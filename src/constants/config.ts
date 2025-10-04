const AppConfig = {
  backend: {
    base_url: process.env.NEXT_PUBLIC_BASE_URL,
    ai_base_url: process.env.NEXT_PUBLIC_AI_BASE_URL,
    timeout: process.env.NEXT_PUBLIC_API_TIMEOUT || "1000",
  },
};

export default AppConfig;
