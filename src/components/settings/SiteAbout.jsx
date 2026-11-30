import React from 'react';

import './SiteAbout.scss';

const SiteAbout = () => {

  return (
    <div className='SiteAbout'>
      <h2 className='no-top-border'>About</h2>

      <div className='settings-section'>
        <p>
          Hi! My name is <a href="https://wick.works/about/" target="_blank">Olive</a>.
          I wanted an online dice roller that fit
          my <a href="https://wick.itch.io/aesthetic" target="_blank" rel="noopener noreferrer">aesthetic</a> sensibilities,
          so I built this!
        </p>
      </div>

      <h3>Credits</h3>
      <div className='settings-section'>
        <p>
          With additional bugfixing help from <a href="https://www.dawdle.dev/" target="_blank" rel="noopener noreferrer">Hazel Fauna</a>.
        </p>
      </div>

      <h3>Contact</h3>
      <div className='settings-section'>
        <p>
          You can see current bugs and someday-features on
          this <a href="https://trello.com/b/e24TNiu1/witchdice" target="_blank" rel="noopener noreferrer">Trello board</a>.
        </p>

        <p>If you find a bug, please let me know in one of these places!</p>
        <ul>
          <li>open a <a href="https://github.com/wickworks/witchdice/issues" target="_blank" rel="noopener noreferrer">Github issue</a></li>
          <li>at olive@lacewing.games</li>
        </ul>
        <p className='tipjar'>
          Tip jar:
          <a href="https://ko-fi.com/wickworks" target="_blank" rel="noopener noreferrer">
            <span className='asset kofi' />
          </a>
        </p>
      </div>
    </div>
  )
}

export default SiteAbout ;
