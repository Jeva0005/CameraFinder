export type WikiSearchResponse = {
  query?: {
    search?: Array<{
      title: string;
      pageid: number;
      snippet?: string;
    }>;
  };
};

export type WikiSummary = {
  title: string;
  description?: string;
  extract?: string;
  thumbnail?: {
    source: string;
    width: number;
    height: number;
  };
  originalimage?: {
    source: string;
    width: number;
    height: number;
  };
  content_urls?: {
    desktop?: {
      page?: string;
    };
  };
};