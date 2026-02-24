import { useState, useEffect } from "react";

function useWeather(city) {
  
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);

    if (!city) return;
    fetch(`https://wttr.in/${city}?format=j1`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("City not found");
        }
        return res.json();
      })
      .then((data) => {
        // const current = data.current_condition[0];
        setWeather({
          temp: data.current_condition[0].temp_C,
          humidity: data.current_condition[0].humidity,
          wind: data.current_condition[0].windspeedKmph,
          desc:data.current_condition[0].weatherDesc[0].value,
        });
        setLoading(false);
      })
      .catch((err) => {
        setError("City not found");
        setLoading(false);
      });
  }, [city]);

  return { weather, loading, error };
}

export default useWeather;
