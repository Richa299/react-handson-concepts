import { useEffect, useState } from "react";

export default function Parent({ url, render }) {
  const [data, setData] = useState();
  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((res) => setData(res));
  }, [url]);
  return render(data);
}
