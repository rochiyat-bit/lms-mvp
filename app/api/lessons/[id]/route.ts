import { NextRequest, NextResponse } from 'next/server';
import Lesson from '@/database/models/Lesson';
import Course from '@/database/models/Course';
import UserProgress from '@/database/models/UserProgress';
import { requireAuth } from '@/lib/auth/middleware';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check authentication
    const auth = await requireAuth();
    if ('error' in auth) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const lesson = await Lesson.findByPk(id, {
      include: [
        {
          model: Course,
          as: 'course',
        },
      ],
    });

    if (!lesson) {
      return NextResponse.json(
        { error: 'Lesson not found' },
        { status: 404 }
      );
    }

    // Get user progress for this lesson
    const progress = await UserProgress.findOne({
      where: {
        userId: auth.user.id,
        lessonId: id,
      },
    });

    // Get all lessons in the course for navigation
    const allLessons = await Lesson.findAll({
      where: { courseId: lesson.courseId },
      order: [['order', 'ASC']],
      attributes: ['id', 'title', 'order'],
    });

    return NextResponse.json({
      success: true,
      data: {
        ...lesson.toJSON(),
        userProgress: progress || null,
        navigation: allLessons,
      },
    });
  } catch (error) {
    console.error('Get lesson error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
