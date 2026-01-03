const AppConfig = {
  backend: {
    api_base_url: process.env.NEXT_PUBLIC_API_BASE_URL,
    ai_api_base_url: process.env.NEXT_PUBLIC_AI_API_BASE_URL,
    timeout: process.env.NEXT_PUBLIC_API_TIMEOUT || "30000",
  },
};

export default AppConfig;
