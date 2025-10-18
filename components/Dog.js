'use client'

import { useState } from 'react'
import Image from "next/image";

export default function Dog(props) {
  const [src, setSrc] = useState(props.src)
  return (
    <>
      <button onClick={async () => {
        const url = 'https://dog.ceo/api/breeds/image/random'
        const response = await fetch(url)
        const data = await response.json()
        setSrc(data.message)
      }}>New Dog</button>
      <Image
        alt="Cute dog"
        src={src}
        width="100"
        height="400"
        layout="responsive"
        priority
      />
    </>
  );
}

