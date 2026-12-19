/**
 * Photos from Unsplash (free to use under the Unsplash License).
 * They load from images.unsplash.com through next/image; change an id here to swap a photo.
 */
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=75`;

export const photos = {
  home: u("photo-1619229725920-ac8b63b0631a"), // crowd at a concert at night
  radio: u("photo-1478737270239-2f02b77fc618"), // studio microphone
  stage: u("photo-1565035010268-a3816f98589a"), // people watching a band on stage
  drone: u("photo-1549891063-11310929aab7"), // aerial photo of a castle
  desk: u("photo-1594394489098-74ac04c0fc2e"), // camera filming in a studio
};
