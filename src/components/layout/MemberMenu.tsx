"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";

interface MemberProfile {
  name: string;
  email: string;
}

function accountsOrigin() {
  const { protocol, hostname } = window.location;
  return protocol === "http:" && (hostname === "localhost" || hostname === "127.0.0.1")
    ? `http://${hostname}:4173`
    : "https://accounts.ascooo.com";
}

export function useMemberProfile() {
  const [profile, setProfile] = useState<MemberProfile | null>(null);

  useEffect(() => {
    let request: AbortController | undefined;
    function refresh() {
      request?.abort();
      request = new AbortController();
      const { signal } = request;
      fetch(`${accountsOrigin()}/api/site-account`, {
        credentials: "include",
        cache: "no-store",
        signal,
      })
        .then(async (response) => {
          if (!response.ok) throw new Error("Could not load account");
          const { user } = await response.json();
          if (!signal.aborted) setProfile(user);
        })
        .catch(() => {
          if (!signal.aborted) setProfile(null);
        });
    }

    function onVisible() {
      if (!document.hidden) refresh();
    }

    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) refresh();
    }

    refresh();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      request?.abort();
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return profile;
}

interface MemberMenuProps {
  english: boolean;
  profile: MemberProfile | null;
  mobile?: boolean;
}

export function MemberMenu({ english, profile, mobile = false }: MemberMenuProps) {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutFailed, setSignOutFailed] = useState(false);
  const controls = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const expanded = !!profile && open;
  const localePath = english ? "/en" : "";

  useEffect(() => {
    if (!expanded) return;
    function onPointerDown(event: PointerEvent) {
      if (!controls.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [expanded]);

  function activate(event: MouseEvent<HTMLButtonElement>) {
    if (profile) {
      const mouseClick = event.nativeEvent instanceof PointerEvent && event.nativeEvent.pointerType === "mouse";
      if (mobile || !mouseClick) setOpen(!expanded);
      return;
    }
    const login = new URL(localePath + "/login", accountsOrigin());
    login.searchParams.set("returnTo", window.location.href);
    window.location.assign(login.href);
  }

  async function handleSignOut() {
    setSigningOut(true);
    setSignOutFailed(false);
    try {
      const response = await fetch(`${accountsOrigin()}/api/site-account`, {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Could not sign out");
      window.location.reload();
    } catch {
      setSignOutFailed(true);
      setSigningOut(false);
    }
  }

  const accountLabel = english ? "My account" : "我的帳號";
  const signInLabel = english ? "Sign in to Ascooo" : "登入 Ascooo 帳號";

  return (
    <div
      className={`member-menu member-menu--${mobile ? "mobile" : "desktop"}`}
      ref={controls}
      onPointerEnter={(event) => {
        if (profile && !mobile && event.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (mobile || event.pointerType !== "mouse") return;
        const focused = document.activeElement;
        if (focused === trigger.current || !event.currentTarget.contains(focused)) setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (!expanded || event.key !== "Escape") return;
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
      }}
    >
      <button
        type="button"
        className="member-menu__trigger"
        ref={trigger}
        aria-label={profile ? accountLabel : signInLabel}
        aria-controls={profile ? panelId : undefined}
        aria-expanded={profile ? expanded : undefined}
        onClick={activate}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="9" r="3" />
          <path d="M5.5 19a7 7 0 0 1 13 0" />
        </svg>
        {profile && <span className="member-menu__signed-in" aria-hidden="true" />}
      </button>
      {profile && (
        <div
          className="member-menu__panel"
          id={panelId}
          role="group"
          aria-label={accountLabel}
          data-open={expanded ? "" : undefined}
          inert={!expanded}
        >
          <div className="member-menu__identity">
            <p className="member-menu__name">{profile.name}</p>
            <p className="member-menu__email">{profile.email}</p>
          </div>
          <div className="member-menu__actions">
            <a className="member-menu__action" href={accountsOrigin() + localePath + "/account"}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <circle cx="9" cy="10" r="1.5" />
                <path d="M6.5 15a2.7 2.7 0 0 1 5 0M14.5 10H18m-3.5 4H18" />
              </svg>
              {english ? "Manage account" : "管理帳號"}
            </a>
            <button type="button" className="member-menu__action" disabled={signingOut} onClick={handleSignOut}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5m0-8h10m-4-4 4 4-4 4" />
              </svg>
              {signingOut ? (english ? "Signing out…" : "登出中…") : (english ? "Sign out" : "登出")}
            </button>
          </div>
          {signOutFailed && (
            <p className="member-menu__error" role="alert">
              {english ? "Could not sign out. Try again." : "登出失敗，請再試一次。"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
