/** The hero avatar: a still photo in a 60px rounded square. */
export function Avatar() {
  return (
    <img
      src="/images/avatar.webp"
      alt="Alex Fracazo"
      width={60}
      height={60}
      className="mt-24 mb-8 block h-[60px] w-[60px] rounded-[14px] object-cover outline-1 -outline-offset-1 outline-(--img-outline) max-md:mt-14"
    />
  );
}
