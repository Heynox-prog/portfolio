{ /* Currently not in use */ }

export default function NotEnable() {
    return (
        <>
            <div className="fixed bottom-2 left-2 z-1000 max-md:w-[calc(100%-14px)]">
                <p className="bg-(--error-bg) text-(--error-text) border-2 border-(--error-border) text-[14px] px-5 pr-15 py-2.5 text-left">
                    Fonctionnalité non disponible
                </p>
            </div>
        </>
    );
}