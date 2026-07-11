Drop your real photos in here (friends/family, travel, headshot) and update
`src/data/personal.ts` to reference them via `next/image`, e.g.:

```tsx
import Image from "next/image";
<Image src="/photos/kyoto.jpg" alt="Kyoto, Japan" width={800} height={500} />
```
