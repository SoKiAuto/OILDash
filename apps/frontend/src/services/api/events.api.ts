const API =
  process.env.NEXT_PUBLIC_API_URL;

export async function getRecentEvents() {

  const res =
    await fetch(

      `${API}/events`,

      {
        cache: "no-store"
      }

    );

  if (!res.ok) {

    throw new Error(
      "Failed to fetch events"
    );

  }

  return res.json();

}