1. 'use client' — the rule of thumb

Default to Server Components. Only add 'use client' when a file needs:

State/hooks (useState, useEffect, useContext)
Browser APIs (window, IntersectionObserver, localStorage)
Event handlers (onClick, onChange)
Third-party libs that rely on the above (framer-motion, etc.)
