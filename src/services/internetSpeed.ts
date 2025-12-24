import { internetSpeedTestProvider } from "@/providers/internetSpeedTester";
const SINGLE_FILE_SIZE_BYTES = 100 * 1024 * 1024;
const NUM_CONCURRENT_TESTS = 10;
const TOTAL_SIZE_BYTES = SINGLE_FILE_SIZE_BYTES * NUM_CONCURRENT_TESTS;
const TOTAL_SIZE_MBITS = (TOTAL_SIZE_BYTES * 8) / (1024 * 1024);

export const testDownloadSpeed = async () => {
  const provider = internetSpeedTestProvider();

  try {
    const response = await provider.get("/download");
    console.log(response);
    return response;
  } catch (e) {
    return null;
  }
};

const downloadSingleFile = async () => {
  const response = await testDownloadSpeed();
  if (!response || response.status < 200 || response.status >= 300) {
    throw new Error(`HTTP error! status: ${response?.status}`);
  }
  await Promise.resolve(response.data);
};

export const startConcurrentTest = async () => {
  const downloadPromises = [];
  for (let i = 0; i < NUM_CONCURRENT_TESTS; i++) {
    downloadPromises.push(downloadSingleFile());
  }
  const startTime = performance.now();

  try {
    await Promise.all(downloadPromises);
    const endTime = performance.now();
    const totalTimeSeconds = (endTime - startTime) / 1000;
    const speedMbps = TOTAL_SIZE_MBITS / totalTimeSeconds;
    return speedMbps.toFixed(2);
  } catch (error) {
    console.error("Concurrent test failed:", error);
    return null;
  }
};
