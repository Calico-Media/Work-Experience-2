[1mdiff --git a/src/components/Dialog.jsx b/src/components/Dialog.jsx[m
[1mindex c661c4e..881933b 100644[m
[1m--- a/src/components/Dialog.jsx[m
[1m+++ b/src/components/Dialog.jsx[m
[36m@@ -2,6 +2,17 @@[m [mimport React, { useEffect, useRef } from 'react'[m
 [m
 export default function Dialog({ title, onClose, children, footer }) {[m
   const panelRef = useRef(null)[m
[32m+[m[32m  const openerRef = useRef(null)[m
[32m+[m
[32m+[m[32m  useEffect(() => {[m
[32m+[m[32m    openerRef.current = document.activeElement[m
[32m+[m[32m    return () => {[m
[32m+[m[32m      const opener = openerRef.current[m
[32m+[m[32m      if (opener && opener.isConnected && typeof opener.focus === 'function') {[m
[32m+[m[32m        opener.focus()[m
[32m+[m[32m      }[m
[32m+[m[32m    }[m
[32m+[m[32m  }, [])[m
 [m
   useEffect(() => {[m
     function onKey(event) {[m
