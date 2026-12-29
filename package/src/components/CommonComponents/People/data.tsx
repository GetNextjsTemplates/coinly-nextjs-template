const PROFILE = "/images/avatar"

export const PEOPLE = {
  jenny: { name: "Jenny Wilson", first: "Jenny", photo: `${PROFILE}/jenny.webp` },
  linda: { name: "Linda Moore", first: "Linda", photo: `${PROFILE}/linda.webp` },
  albert: { name: "Albert Flores", first: "Albert", photo: `${PROFILE}/albert.webp` },
  emily: { name: "Emily Carter", first: "Emily", photo: `${PROFILE}/emily.webp` },
  ben: { name: "Ben Turner", first: "Ben", photo: `${PROFILE}/ben.webp` },
  jessica: { name: "Jessica Lane", first: "Jessica", photo: `${PROFILE}/jessica.webp` },
  davis: { name: "Davis Brooks", first: "Davis", photo: `${PROFILE}/davis.webp` },
  tom: { name: "Tom Harris", first: "Tom", photo: `${PROFILE}/tom.webp` },
};

export type Person = (typeof PEOPLE)[keyof typeof PEOPLE];
