import React, { useEffect } from 'react'

const usePageTitle = (title) => {
    useEffect(() => {
        document.title = title  ? `${title} | nStore` : "nStore"
    },[title])
}

export default usePageTitle