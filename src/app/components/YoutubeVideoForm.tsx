"use client";

import { useForm } from "react-hook-form";
import AnalyseButton from "./AnalyseButton";
import { analyseYoutubeVideo } from "../../actions/analyseYoutubeVideo";

// Define the TypeScript type for form data
type YoutubeFormData = {
  youtubeUrl: string;
};

export default function YoutubeVideoForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<YoutubeFormData>();

  // Handle form submission
  const onSubmit = async (data: YoutubeFormData) => {
    const formData = new FormData();
    formData.append("url", data.youtubeUrl); // Ensure key matches server action
    await analyseYoutubeVideo(formData);
  };

  return (
    <div className="my-8 w-full max-w-2xl mx-auto">
      <form 
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col sm:flex-row gap-2 items-center"
      >
        <input
          {...register("youtubeUrl", { required: "YouTube URL is required" })}
          type="text"
          placeholder="Enter YouTube URL"
          className="flex-1 w-full px-4 py-2 text-gray-700 bg-white border 
                     border-gray-300 rounded-lg focus:outline-none focus:ring-2 
                     focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        />
        <AnalyseButton />

        {/* Show error if input is empty */}
        {errors.youtubeUrl && (
          <p className="text-red-500 text-sm mt-1">{errors.youtubeUrl.message}</p>
        )}
      </form>
    </div>
  );
}