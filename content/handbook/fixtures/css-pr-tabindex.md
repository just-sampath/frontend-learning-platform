# Planted review: CSS pull request

Used in week 2 day 6.

Pretend a teammate opened this pull request. Write review comments. Do not merge it.

```css
/* base.css: proposed change */
:focus {
  outline: none;
}

.skip-link {
  position: absolute;
  top: 0;
  left: 0;
}

.nav a {
  tabindex: 1; /* they also added tabindex="1" on every nav link in HTML */
}

.nav a:nth-child(1) { tabindex: 1; }
```

```html
<a href="#main" class="skip-link">Skip</a>
<nav>
  <a href="index.html" tabindex="1">Overview</a>
  <a href="users.html" tabindex="2">Users</a>
  <a href="settings.html" tabindex="3">Settings</a>
</nav>
<button><div>Save</div></button>
```

Problems the review must name:

1. `outline: none` without a visible replacement hides keyboard focus.
2. Positive `tabindex` breaks source order and traps people in a custom sequence.
3. `tabindex` is not a CSS property.
4. A `div` inside a button is unnecessary; the button already has a role.
5. Skip link has no off-screen/focus-visible pattern, so it may sit on top of the header always, or never be usable.

Write comments as if the author is a colleague, not an enemy.
