(function () {
  const mode = document.currentScript && document.currentScript.dataset.mode;
  const params = new URLSearchParams(window.location.search);

  function normalizeRedirect(value) {
    for (let depth = 0; value && depth < 10; depth++) {
      if (!value.startsWith('/') || value.startsWith('//')) {
        return null;
      }

      const url = new URL(value, window.location.origin);
      if (url.origin !== window.location.origin) {
        return null;
      }

      const nestedRedirect = url.searchParams.get('redirect');
      if (!nestedRedirect) {
        return url.pathname + url.search + url.hash;
      }
      value = nestedRedirect;
    }

    return null;
  }

  if (mode === 'restore') {
    const redirect = normalizeRedirect(params.get('redirect'));
    if (redirect) {
      window.history.replaceState(null, '', redirect);
    }
    return;
  }

  if (mode !== 'fallback') {
    return;
  }

  const target = normalizeRedirect(params.get('redirect'));
  const currentPath = window.location.pathname + window.location.search + window.location.hash;
  if (target && target !== '/' && target !== currentPath) {
    window.location.replace(target);
    return;
  }

  if (currentPath !== '/' && currentPath !== '') {
    window.location.replace('/?redirect=' + encodeURIComponent(currentPath));
  } else {
    window.location.replace('/');
  }
})();
