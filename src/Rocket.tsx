
type Props = {
  progress: number
  launching: boolean
}

export default function Rocket({ progress, launching }: Props) {
  const parts = [
    <g key="1">
      <path d="M75 328H245V341H75Z" fill="#80939f" />
      <path d="M91 341H107V365H91ZM213 341H229V365H213Z" fill="#465a70" />
    </g>,

    <g key="2">
      <path d="M131 296H189L201 325H119Z" fill="#62788c" stroke="#1b2b40" strokeWidth="3" />
      <path d="M128 320H192" stroke="#f9d99a" strokeWidth="5" />
    </g>,

    <g key="3">
      <path d="M122 240H198V302H122Z" fill="#ee7550" stroke="#1b2b40" strokeWidth="3" />
      <path d="M139 245V295" stroke="#ffac85" strokeWidth="8" />
    </g>,

    <g key="4">
      <path d="M122 245L83 316V259L122 217Z" fill="#ee7550" stroke="#1b2b40" strokeWidth="3" />
    </g>,

    <g key="5">
      <path d="M198 245L237 316V259L198 217Z" fill="#ee7550" stroke="#1b2b40" strokeWidth="3" />
    </g>,

    <g key="6">
      <path d="M122 165H198V249H122Z" fill="#f3edda" stroke="#1b2b40" strokeWidth="3" />
      <path d="M137 169V243" stroke="#fffaf0" strokeWidth="9" />
      <path d="M123 230H197" stroke="#80939f" strokeWidth="5" />
    </g>,

    <g key="7">
      <path d="M122 165V119Q160 63 198 119V165Z" fill="#f3edda" stroke="#1b2b40" strokeWidth="3" />
      <path d="M135 130V158" stroke="#fffaf0" strokeWidth="8" />
    </g>,

    <g key="8">
      <circle cx="160" cy="145" r="20" fill="#304960" stroke="#1b2b40" strokeWidth="4" />
      <circle cx="160" cy="145" r="13" fill="#9ad7e0" />
      <path d="M153 138L163 134" stroke="#e8ffff" strokeWidth="4" strokeLinecap="round" />
    </g>,

    <g key="9">
      <path d="M137 99L160 59L183 99Z" fill="#ee7550" stroke="#1b2b40" strokeWidth="3" />
      <path d="M129 185H191" stroke="#ee7550" strokeWidth="9" />
    </g>,

    <g key="10">
      <path d="M160 205L172 215L160 225L148 215Z" fill="#ee7550" />
      <circle cx="160" cy="215" r="3" fill="#fff5df" />
    </g>
  ]

  return (
    <div className={'rocket-scene' + (launching ? ' launching' : '')}>
      <svg viewBox="0 0 320 400" role="img" aria-label="Rocket">
        <circle cx="253" cy="70" r="33" fill="#f4ce88" />
        <circle cx="241" cy="59" r="8" fill="#d9b477" />
        <circle cx="265" cy="81" r="5" fill="#d9b477" />

        {Array.from({ length: 22 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 73 + 23) % 310}
            cy={(i * 47 + 17) % 270}
            r={i % 3 === 0 ? 2 : 1}
            fill="#f3edda"
            opacity={0.45 + (i % 3) * 0.2}
            className="star"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}

        <path
          d="M0 342L44 306L96 342L150 319L206 345L270 302L320 335V400H0Z"
          fill="#35485e"
        />

        <path
          d="M0 365Q60 350 115 367T230 368T320 359V400H0Z"
          fill="#53677c"
        />

        <g className="launch-platform">
          {progress >= 1 && parts[0]}
        </g>

        <g className="rocket-body">
          {parts.slice(1).map((part, i) =>
            progress >= i + 2 ? (
              <g
                key={i}
                className={progress === i + 2 ? 'new-part' : ''}
              >
                {part}
              </g>
            ) : null
          )}

          {launching && (
            <g className="flame">
              <path d="M132 324Q122 352 160 398Q198 352 188 324Z" fill="#ee7550" />
              <path d="M144 324Q140 350 160 374Q180 350 176 324Z" fill="#f9ce79" />
              <path d="M153 324L160 354L167 324Z" fill="#fff8e6" />
            </g>
          )}
        </g>

        <g transform="translate(43 309)">
          <g className="astronaut">
            <rect x="-3" y="21" width="13" height="22" rx="4" fill="#a0b3c2" />
            <rect x="7" y="20" width="28" height="26" rx="7" fill="#f3edda" stroke="#263b50" strokeWidth="2" />
            <rect x="7" y="39" width="11" height="15" rx="4" fill="#f3edda" />
            <rect x="24" y="39" width="11" height="15" rx="4" fill="#f3edda" />
            <circle cx="21" cy="12" r="17" fill="#f3edda" stroke="#263b50" strokeWidth="2" />
            <rect x="10" y="5" width="25" height="16" rx="8" fill="#8ec6d5" />
            <path d="M15 8H23" stroke="white" strokeWidth="3" strokeLinecap="round" />
            <path d="M35 26L44 18" stroke="#f3edda" strokeWidth="9" strokeLinecap="round" />
            <rect x="15" y="27" width="12" height="9" rx="2" fill="#ee7550" />
          </g>
        </g>

        {launching && Array.from({ length: 10 }, (_, i) => (
          <circle
            key={i}
            className="smoke"
            cx={110 + i * 11}
            cy={344 + (i % 3) * 8}
            r={15 + i % 4 * 3}
            fill="#e1dfd7"
            style={{ animationDelay: `${i * 0.09}s` }}
          />
        ))}
      </svg>

      <div className="rocket-progress">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className={i < progress ? 'filled' : ''} />
        ))}
      </div>
    </div>
  )
}
