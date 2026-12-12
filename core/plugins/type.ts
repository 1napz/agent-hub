import { Plugin, PluginContext, Logger } from "./types.js";
import axios from "axios";

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

if (!WEATHER_API_KEY) {
  throw new Error(
    "WEATHER_API_KEY is not set. Please configure it in your environment."
  );
}

export const weatherPlugin: Plugin = {
  metadata: {
    id: "weather",
    name: "Weather Plugin",
    version: "1.0.0",
    description:
      "Fetches current weather and forecast for a given location",
    author: "zyntromedia",
    license: "MIT",
  },

  private logger: Logger | null = null;

  async initialize(ctx: PluginContext): Promise<void> {
    this.logger = ctx.logger;
    this.logger.info(`Weather plugin initialized for agent ${ctx.agentId}`);
  },

  async execute(
    input: Record<string, unknown>,
    ctx: PluginContext
  ): Promise<Record<string, unknown>> {
      ): Promise<Record<string, unknown>> {
    const city = input?.city as string;
    const units = (input?.units as "metric" | "imperial" | undefined) ?? "metric";

    if (!city) {
      throw new Error("Missing required parameter: city");
    }

    this.logger?.info(`Fetching weather for: ${city}`, { agentId: ctx.agentId });

    const response = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
      params: {
        q: city,
        appid: WEATHER_API_KEY,
        units,
      },
      timeout: 10_000,
    });

    const data = response.data;

    return {
      location: data.name,
      country: data.sys.country,
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      windSpeed: data.wind.speed,
      units,
      timestamp: new Date().toISOString(),
    };
  },

  async cleanup(): Promise<void> {
    this.logger?.info("Weather plugin cleaned up");
  },
};
