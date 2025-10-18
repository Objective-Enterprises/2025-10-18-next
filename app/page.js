import Dog from "@/components/Dog";
import Image from "next/image";

export default async function Home() {
  const url = 'https://dog.ceo/api/breeds/image/random'
  const response = await fetch(url)
  const data = await response.json()
  return (
    <>
      <Dog src={data.message} />
    </>
  );
}
