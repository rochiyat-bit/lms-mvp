import { NextRequest, NextResponse } from 'next/server';
import Course from '@/database/models/Course';
import Lesson from '@/database/models/Lesson';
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

    const course = await Course.findByPk(id);

    if (!course) {
      return NextResponse.json(
        { error: 'Course not found' },
        { status: 404 }
      );
    }

    // Get lessons for this course
    const lessons = await Lesson.findAll({
      where: { courseId: id },
      order: [['order', 'ASC']],
    });

    // Get user progress for these lessons
    const progress = await UserProgress.findAll({
      where: {
        userId: auth.user.id,
        courseId: id,
      },
    });

    // Calculate overall progress
    const totalLessons = lessons.length;
    const completedLessons = progress.filter(p => p.completed).length;
    const overallProgress = totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0;

    return NextResponse.json({
      success: true,
      data: {
        ...course.toJSON(),
        lessons: lessons.map(lesson => ({
          ...lesson.toJSON(),
          userProgress: progress.find(p => p.lessonId === lesson.id) || null,
        })),
        userProgress: {
          totalLessons,
          completedLessons,
          overallProgress,
        },
      },
    });
  } catch (error) {
    console.error('Get course error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
