import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Image, Video, BarChart3, Smile, Calendar, MapPin, X, Loader2 } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useCreateTweet } from '../hooks/useTweets';

const tweetSchema = z.object({
  content: z
    .string()
    .min(1, 'Tweet content is required')
    .max(280, 'Tweet must be less than 280 characters'),
});

type TweetFormData = z.infer<typeof tweetSchema>;

interface TweetComposerProps {
  onTweetCreated?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
}

const TweetComposer: React.FC<TweetComposerProps> = ({
  onTweetCreated,
  placeholder = "What's happening?",
  autoFocus = false,
}) => {
  const { user } = useAuthStore();
  const createTweetMutation = useCreateTweet();
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [selectedVideos, setSelectedVideos] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<TweetFormData>({
    resolver: zodResolver(tweetSchema),
  });

  const content = watch('content', '');
  const remainingCharacters = 280 - content.length;

  const onSubmit = async (data: TweetFormData) => {
    try {
      await createTweetMutation.mutateAsync({
        content: data.content,
        images: selectedImages.length > 0 ? selectedImages : undefined,
        videos: selectedVideos.length > 0 ? selectedVideos : undefined,
      });

      // Reset form
      reset();
      setSelectedImages([]);
      setSelectedVideos([]);
      
      if (onTweetCreated) {
        onTweetCreated();
      }
    } catch (error) {
      console.error('Error creating tweet:', error);
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const removeVideo = (index: number) => {
    setSelectedVideos(prev => prev.filter((_, i) => i !== index));
  };

  const canTweet = content.trim().length > 0 && remainingCharacters >= 0 && !createTweetMutation.isPending;

  if (!user) return null;

  return (
    <div className="border-b border-gray-200 dark:border-gray-800 p-4">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex space-x-4">
          {/* Avatar */}
          <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex-shrink-0 flex items-center justify-center">
            {user.avatar ? (
              <img 
                src={user.avatar} 
                alt={user.displayName}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span className="text-white font-semibold">
                {user.displayName.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="flex-1">
            {/* Text Area */}
            <textarea
              {...register('content')}
              placeholder={placeholder}
              autoFocus={autoFocus}
              className="w-full text-xl placeholder-gray-500 bg-transparent resize-none border-none outline-none text-gray-900 dark:text-white min-h-[120px]"
              rows={3}
            />

            {/* Error Message */}
            {errors.content && (
              <p className="text-red-500 text-sm mt-1">{errors.content.message}</p>
            )}

            {/* Selected Images */}
            {selectedImages.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-2 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
                {selectedImages.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image}
                      alt={`Selected ${index + 1}`}
                      className="w-full h-48 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 w-8 h-8 bg-black bg-opacity-60 rounded-full flex items-center justify-center hover:bg-opacity-80 transition-colors"
                    >
                      <X className="h-4 w-4 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Selected Videos */}
            {selectedVideos.length > 0 && (
              <div className="mt-3">
                {selectedVideos.map((video, index) => (
                  <div key={index} className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
                    <video
                      src={video}
                      controls
                      className="w-full max-h-64"
                    />
                    <button
                      type="button"
                      onClick={() => removeVideo(index)}
                      className="absolute top-2 right-2 w-8 h-8 bg-black bg-opacity-60 rounded-full flex items-center justify-center hover:bg-opacity-80 transition-colors"
                    >
                      <X className="h-4 w-4 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Action Bar */}
            <div className="flex items-center justify-between mt-4">
              {/* Media Options */}
              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  className="p-2 text-twitter-500 hover:bg-twitter-50 dark:hover:bg-twitter-900/20 rounded-full transition-colors"
                  title="Add photos"
                >
                  <Image className="h-5 w-5" />
                </button>
                
                <button
                  type="button"
                  className="p-2 text-twitter-500 hover:bg-twitter-50 dark:hover:bg-twitter-900/20 rounded-full transition-colors"
                  title="Add video"
                >
                  <Video className="h-5 w-5" />
                </button>
                
                <button
                  type="button"
                  className="p-2 text-twitter-500 hover:bg-twitter-50 dark:hover:bg-twitter-900/20 rounded-full transition-colors"
                  title="Create poll"
                >
                  <BarChart3 className="h-5 w-5" />
                </button>
                
                <button
                  type="button"
                  className="p-2 text-twitter-500 hover:bg-twitter-50 dark:hover:bg-twitter-900/20 rounded-full transition-colors"
                  title="Add emoji"
                >
                  <Smile className="h-5 w-5" />
                </button>
                
                <button
                  type="button"
                  className="p-2 text-twitter-500 hover:bg-twitter-50 dark:hover:bg-twitter-900/20 rounded-full transition-colors"
                  title="Schedule"
                >
                  <Calendar className="h-5 w-5" />
                </button>
                
                <button
                  type="button"
                  className="p-2 text-twitter-500 hover:bg-twitter-50 dark:hover:bg-twitter-900/20 rounded-full transition-colors"
                  title="Add location"
                >
                  <MapPin className="h-5 w-5" />
                </button>
              </div>

              {/* Submit Section */}
              <div className="flex items-center space-x-4">
                {/* Character Count */}
                <div className="flex items-center space-x-2">
                  <div className="relative w-8 h-8">
                    <svg className="w-8 h-8 transform -rotate-90">
                      <circle
                        cx="16"
                        cy="16"
                        r="14"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                        className="text-gray-200 dark:text-gray-700"
                      />
                      <circle
                        cx="16"
                        cy="16"
                        r="14"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray={`${(content.length / 280) * 87.96} 87.96`}
                        className={
                          remainingCharacters < 20
                            ? 'text-red-500'
                            : remainingCharacters < 40
                            ? 'text-yellow-500'
                            : 'text-twitter-500'
                        }
                      />
                    </svg>
                    {remainingCharacters < 20 && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-semibold text-red-500">
                          {remainingCharacters}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Tweet Button */}
                <button
                  type="submit"
                  disabled={!canTweet}
                  className="bg-twitter-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-twitter-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                >
                  {createTweetMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Tweeting...</span>
                    </>
                  ) : (
                    <span>Tweet</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TweetComposer;
