export default async function handler(request, response) {
  try {
    const peopleResponse = await fetch("http://api.open-notify.org/astros.json");
    if (!peopleResponse.ok) {
      throw new Error(`People request failed: ${peopleResponse.status}`);
    }

    const data = await peopleResponse.json();
    response.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=120");
    return response.status(200).json({
      number: data.number,
      people: data.people.map((person, index) => ({
        id: `${person.name}-${index}`,
        name: person.name,
        craft: person.craft,
        status: "On mission",
      })),
    });
  } catch (error) {
    return response.status(500).json({
      message: "Unable to load astronauts in space.",
      detail: error.message,
    });
  }
}
