useEffect(() => {
  const backendURL =
    window.location.hostname === "localhost"
      ? "http://localhost:5000/api/hello"
      : "http://backend:5000/api/hello";

  let isMounted = true; // prevent state updates after unmount

  fetch(backendURL)
    .then((res) => {
      if (!res.ok) throw new Error("Network response was not ok");
      return res.json();
    })
    .then((data) => {
      if (isMounted) setMessage(data.message);
    })
    .catch((error) => {
      console.error("Error fetching backend:", error);
      if (isMounted) setMessage("Error connecting to backend");
    });

  // Cleanup
  return () => {
    isMounted = false;
  };
}, []);
