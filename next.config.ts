const basePath =
  process.env.NODE_ENV === "production" ? "/nitido-estetica-automotiva" : "";

export default {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  trailingSlash: true,
  devIndicators: false,
};
