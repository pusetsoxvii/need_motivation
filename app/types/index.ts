// types/index.ts (optional - you can create this file for shared types)
export interface Quote {
    text: string;
    id: number;
  }
  
  export interface JsonGPTResponse {
    choices?: Array<{
      message: {
        content: string;
      };
    }>;
    [key: string]: unknown;
  }
  
  export interface ApiErrorResponse {
    error: string;
    message: string;
  }