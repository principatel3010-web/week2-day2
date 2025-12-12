

function App() {
  const data = [
    {
      title: "Mountain Explorer",
      description: "A thrilling journey through high peaks and snowy trails.",
      category: "Adventure",
      tags: ["Hiking", "Nature", "Outdoors"]
    },
    {
      title: "City Nights",
      description: "A story set in a neon-lit futuristic metropolis.",
      category: "Sci-Fi",
      tags: ["Cyberpunk", "Urban", "Tech"]
    },
    {
      title: "Garden Delights",
      description: "Tips and tricks for growing your dream backyard garden.",
      category: "Lifestyle",
      tags: ["Plants", "DIY", "Home"]
    }
  ];

  return (
    <div style={{ display: "flex" }}>
      {data.map((item, i) => (
        <Card
          key={i}
          title={item.title}
          description={item.description}
          category={item.category}
          tags={item.tags}
        />
      ))}
    </div>
  );
}

export default App;
