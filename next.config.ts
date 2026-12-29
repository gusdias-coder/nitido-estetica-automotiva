const basePath = process.env.NODE_ENV === "production" ? "/nitido-estetica-automotiva" : "";
export default { output: "export", basePath, images: { unoptimized: true }, trailingSlash: true, devIndicators: false };
