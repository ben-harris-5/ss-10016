import { context, reddit } from "@devvit/web/server";

export const createPost = async () => {
  const { subredditName } = context;
  if (!subredditName) {
    throw new Error("subredditName is required");
  }

  return await reddit.submitPost({
    splash: {
      appDisplayName: "ss-10016",
    },
    subredditName: subredditName,
    title: "ss-10016",
  });
};
