// The old pages.dev host goes to the canonical domain; branch previews (<branch>.five-dollar-stack.pages.dev) are untouched.
export const onRequest = ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname !== "five-dollar-stack.pages.dev") return next();
  return Response.redirect(`https://fivedollarstack.com${url.pathname}${url.search}`, 301);
};
