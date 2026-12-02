'use client';

import Image from 'next/image';
import { useState } from 'react';

export function Photo({ src, alt, className = '', sizes = '(max-width: 680px) 100vw, (max-width: 1050px) 50vw, 640px', preload = false }: {
  src: string; alt: string; className?: string; sizes?: string; preload?: boolean;
}) {
  const [failedSource, setFailedSource] = useState<string>();
  const useOriginal = failedSource === src;

  return <div className={'photo ' + className}>
    <Image src={src} alt={alt} fill sizes={sizes} preload={preload} unoptimized={useOriginal}
      onError={useOriginal ? undefined : () => setFailedSource(src)}/>
  </div>;
}
