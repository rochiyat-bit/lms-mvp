'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const ReactPlayer = dynamic(() => import('react-player/lazy'), { ssr: false });

interface Lesson {
  id: number;
  courseId: number;
  title: string;
  description: string;
  type: 'video' | 'text';
  content: string;
  duration: number;
  course: {
    id: number;
    title: string;
  };
  userProgress: {
    completed: boolean;
    progress: number;
  } | null;
  navigation: Array<{
    id: number;
    title: string;
    order: number;
  }>;
}

export default function LessonPage() {
  const router = useRouter();
  const params = useParams();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (params.id) {
      fetchLesson();
    }
  }, [params.id]);

  const fetchLesson = async () => {
    try {
      const response = await fetch(`/api/lessons/${params.id}`);

      if (response.status === 401) {
        router.push('/login');
        return;
      }

      const data = await response.json();

      if (response.ok) {
        setLesson(data.data);
        setCompleted(data.data.userProgress?.completed || false);
        setProgress(data.data.userProgress?.progress || 0);
      } else {
        setError(data.error || 'Failed to load lesson');
      }
    } catch (error) {
      setError('An error occurred while loading lesson');
    } finally {
      setLoading(false);
    }
  };

  const updateProgress = async (newProgress: number, isCompleted: boolean) => {
    try {
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: params.id,
          progress: newProgress,
          completed: isCompleted,
        }),
      });
    } catch (error) {
      console.error('Failed to update progress:', error);
    }
  };

  const handleMarkComplete = async () => {
    const newCompleted = !completed;
    setCompleted(newCompleted);
    setProgress(newCompleted ? 100 : progress);
    await updateProgress(newCompleted ? 100 : progress, newCompleted);
  };

  const handleVideoProgress = (state: { played: number }) => {
    const newProgress = Math.round(state.played * 100);
    if (newProgress > progress) {
      setProgress(newProgress);

      // Auto-complete when 90% watched
      if (newProgress >= 90 && !completed) {
        setCompleted(true);
        updateProgress(100, true);
      } else if (newProgress % 10 === 0) {
        // Update every 10%
        updateProgress(newProgress, completed);
      }
    }
  };

  const getCurrentLessonIndex = () => {
    if (!lesson) return -1;
    return lesson.navigation.findIndex((l) => l.id === lesson.id);
  };

  const getNextLesson = () => {
    if (!lesson) return null;
    const currentIndex = getCurrentLessonIndex();
    return lesson.navigation[currentIndex + 1] || null;
  };

  const getPreviousLesson = () => {
    if (!lesson) return null;
    const currentIndex = getCurrentLessonIndex();
    return lesson.navigation[currentIndex - 1] || null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading lesson...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error || 'Lesson not found'}
          </div>
        </div>
      </div>
    );
  }

  const nextLesson = getNextLesson();
  const previousLesson = getPreviousLesson();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Link
            href={`/courses/${lesson.courseId}`}
            className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to {lesson.course.title}
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Lesson Header */}
              <div className="p-6 border-b">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {lesson.title}
                </h1>
                <p className="text-gray-600">{lesson.description}</p>
                <div className="flex items-center gap-4 mt-4">
                  <span className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded-full">
                    {lesson.type}
                  </span>
                  <span className="text-sm text-gray-500">
                    {lesson.duration} minutes
                  </span>
                  {completed && (
                    <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                      ✓ Completed
                    </span>
                  )}
                </div>

                {/* Progress Bar */}
                {!completed && progress > 0 && (
                  <div className="mt-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-600 mt-1 inline-block">
                      {progress}% progress
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                {lesson.type === 'video' ? (
                  <div className="aspect-video bg-black rounded-lg overflow-hidden">
                    <ReactPlayer
                      url={lesson.content}
                      controls
                      width="100%"
                      height="100%"
                      onProgress={handleVideoProgress}
                      progressInterval={5000}
                    />
                  </div>
                ) : (
                  <div
                    className="prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: lesson.content }}
                  />
                )}
              </div>

              {/* Actions */}
              <div className="p-6 border-t bg-gray-50">
                <button
                  onClick={handleMarkComplete}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition ${
                    completed
                      ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {completed ? 'Mark as Incomplete' : 'Mark as Complete'}
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-6">
              {previousLesson ? (
                <Link
                  href={`/lessons/${previousLesson.id}`}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  Previous Lesson
                </Link>
              ) : (
                <div></div>
              )}
              {nextLesson ? (
                <Link
                  href={`/lessons/${nextLesson.id}`}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
                >
                  Next Lesson
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              ) : (
                <div></div>
              )}
            </div>
          </div>

          {/* Sidebar - Course Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Course Content
              </h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {lesson.navigation.map((navLesson) => (
                  <Link
                    key={navLesson.id}
                    href={`/lessons/${navLesson.id}`}
                    className={`block p-3 rounded-lg transition ${
                      navLesson.id === lesson.id
                        ? 'bg-blue-100 border-2 border-blue-600'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-700">
                        {navLesson.order}. {navLesson.title}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
