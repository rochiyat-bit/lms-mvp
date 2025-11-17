import { NextRequest, NextResponse } from 'next/server';
import UserProgress from '@/database/models/UserProgress';
import Lesson from '@/database/models/Lesson';
import { requireAuth } from '@/lib/auth/middleware';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const auth = await requireAuth();
    if ('error' in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const body = await request.json();
    const { lessonId, progress, completed } = body;

    // Validation
    if (!lessonId) {
      return NextResponse.json(
        { error: 'Lesson ID is required' },
        { status: 400 }
      );
    }

    if (progress !== undefined && (progress < 0 || progress > 100)) {
      return NextResponse.json(
        { error: 'Progress must be between 0 and 100' },
        { status: 400 }
      );
    }

    // Get lesson to verify it exists and get courseId
    const lesson = await Lesson.findByPk(lessonId);
    if (!lesson) {
      return NextResponse.json(
        { error: 'Lesson not found' },
        { status: 404 }
      );
    }

    // Update or create progress
    const [userProgress, created] = await UserProgress.upsert({
      userId: auth.user.id,
      lessonId,
      courseId: lesson.courseId,
      progress: progress !== undefined ? progress : 0,
      completed: completed !== undefined ? completed : false,
      lastWatchedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: created ? 'Progress created' : 'Progress updated',
      data: userProgress,
    });
  } catch (error) {
    console.error('Update progress error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const auth = await requireAuth();
    if ('error' in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const { searchParams } = new URL(request.url);
    const courseId = searchParams.get('courseId');

    const where: any = { userId: auth.user.id };
    if (courseId) {
      where.courseId = courseId;
    }

    const progress = await UserProgress.findAll({
      where,
      include: [
        {
          model: Lesson,
          as: 'lesson',
          attributes: ['id', 'title', 'type', 'duration'],
        },
      ],
      order: [['lastWatchedAt', 'DESC']],
    });

    return NextResponse.json({
      success: true,
      data: progress,
    });
  } catch (error) {
    console.error('Get progress error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
