# Roadmap

What could come next, in rough order of importance. Nothing here is promised or dated. Delete an item when it's done; the pull request is the record.

## Next

- [ ] **Check that the contact form still sends.** It shares an EmailJS service with my portfolio, where messages stopped sending in December 2026. It probably needs new IDs in `src/contact.js`, then one real message to confirm it arrives. The tests use a fake reply, so they can't catch this.
- [ ] **Run the tests on every pull request.** At the moment they only run when someone remembers to.
- [ ] **Try it on real devices.** The tests only use Chromium. It needs Safari, Firefox, a real phone and a screen reader.

## Site

- [ ] **Give the "Find Out" buttons somewhere to go**, or remove them. They only jump to the top of the page.
- [ ] **Decide what the sign-up card should do.** Submit only reloads the page, and it asks for a password that nothing uses.
- [ ] **Add a preview picture** for when the site is shared in a message.
