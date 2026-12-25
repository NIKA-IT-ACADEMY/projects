const API_KEY = "5de9185f-17e6-46cb-8845-3ac6ae7d3581";

export async function getData(url) {
  try {
    const resp = await fetch(url, {
      method: "GET",
      headers: {
        "X-STEP-KEY": API_KEY,
        "Content-Type": "application/json",
      },
    });

    if (!resp.ok) {
      throw new Error(`შეცდომა: ${resp.status}`);
    }

    return resp.json();
  } catch (error) {
    console.log("დაფიქსირდა შეცდომა getData ფუნქციაში", error);
  }
}
