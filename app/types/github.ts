export type GitHubRepo = {
  name: string;
  description: string | null;
  stargazerCount: number;
  url: string;
};

export type GitHubProfile = {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  followers: {
    totalCount: number;
  };
  repositories: {
    nodes: GitHubRepo[];
  };
};

export type GitHubResponse = {
  viewer: GitHubProfile;
};
