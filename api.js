const API_KEY = "89c5d3e5-260e-445b-8c80-f7368f0f6968";

export async function getData(url) {
  const resp = await fetch(url, {
    method: "GET",
    headers: {
      "X-STEP-KEY": API_KEY,
      "Content-Type": "application/json",
    },
  });

  return resp.json();
}
