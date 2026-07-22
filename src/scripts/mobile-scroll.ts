(() => {
  if (!('matchMedia' in window)) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.documentElement.classList.remove('has-mobile-scroll');
    return;
  }

  const stage = document.querySelector('#profile-stage') as HTMLElement;
  const profile = document.querySelector('#profile-motion') as HTMLElement;
  const intro = document.querySelector('.intro-block') as HTMLElement;
  if (!stage || !profile || !intro) {
    document.documentElement.classList.remove('has-mobile-scroll');
    return;
  }

  document.documentElement.classList.add('has-mobile-scroll');

  const clamp = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max);

  const easeOutCubic = (value: number) =>
    1 - Math.pow(1 - value, 3);

  let ticking = false;
  let active = window.innerWidth < 1024;

  const clearMobileVars = () => {
    profile.style.removeProperty('--profile-shift-x');
    profile.style.removeProperty('--profile-scale');
    profile.style.removeProperty('--profile-opacity');
    intro.style.removeProperty('--intro-opacity');
    intro.style.removeProperty('--intro-y');
    profile.classList.remove('profile-is-hidden');
    profile.style.pointerEvents = '';
  };

  const applyProgress = (progress: number) => {
    const profileProgress = clamp((progress - 0.08) / 0.62, 0, 1);
    const easedProfile = easeOutCubic(profileProgress);
    const profileShift = -62 * easedProfile;
    const profileScale = 1 - 0.12 * easedProfile;
    const profileOpacity = 1 - easedProfile;

    profile.style.setProperty('--profile-shift-x', `${profileShift}vw`);
    profile.style.setProperty('--profile-scale', profileScale.toString());
    profile.style.setProperty('--profile-opacity', profileOpacity.toString());

    if (profileOpacity <= 0.05) {
      profile.classList.add('profile-is-hidden');
    } else {
      profile.classList.remove('profile-is-hidden');
    }

    const introProgress = clamp((progress - 0.14) / 0.52, 0, 1);
    const easedIntro = easeOutCubic(introProgress);
    const introOpacity = easedIntro;
    const introY = 20 * (1 - easedIntro);

    intro.style.setProperty('--intro-opacity', introOpacity.toString());
    intro.style.setProperty('--intro-y', `${introY}svh`);
  };

  const updateScene = () => {
    const isMobile = window.innerWidth < 1024;

    if (isMobile !== active) {
      active = isMobile;
      if (!active) {
        clearMobileVars();
        document.documentElement.classList.remove('has-mobile-scroll');
        return;
      }
    }

    if (!active) return;

    const scrollDistance = stage.offsetHeight - window.innerHeight;

    if (scrollDistance <= 0) {
      applyProgress(0);
      return;
    }

    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    const progress = clamp(
      (window.scrollY - stageTop) / scrollDistance,
      0,
      1
    );

    applyProgress(progress);
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateScene();
        ticking = false;
      });
      ticking = true;
    }
  };

  const onResize = () => {
    updateScene();
  };

  updateScene();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
})();
