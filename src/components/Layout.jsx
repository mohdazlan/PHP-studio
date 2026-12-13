import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import ParticipantAuthBar from './ParticipantAuthBar';

export default function Layout() {
  return (
    <>
      <header>
        <div className="top">
          <Link className="brand" to="/">
            <span className="brandmark">
              P<span>.</span>
            </span>
            <span>
              PHP <strong>Learning Studio</strong>
            </span>
          </Link>
          <nav className="header-nav" aria-label="Site navigation">
            <Link className="header-link" to="/research">
              Research Participation
            </Link>
            <ParticipantAuthBar />
          </nav>
        </div>
      </header>

      <main>
        <Sidebar />
        <div className="content">
          <Outlet />
        </div>
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <span>DFP40443 · Full-Stack Web Development</span>
          <Link to="/research">Research Participation ↗</Link>
        </div>
      </footer>
    </>
  );
}
