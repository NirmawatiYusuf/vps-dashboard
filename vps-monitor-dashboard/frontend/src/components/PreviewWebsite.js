import React from 'react';

const PreviewWebsite = () => {
    return (
        <div className="flex flex-col space-y-4">
            <h2 className="text-xl font-semibold">Preview Website</h2>
            <div className="flex space-x-4">
                <iframe
                    src="http://103.252.116.203:8080/"
                    title="Website Preview 1"
                    className="w-full h-96 border"
                />
                <iframe
                    src="http://103.252.116.203:7575/dashboard"
                    title="Website Preview 2"
                    className="w-full h-96 border"
                />
            </div>
        </div>
    );
};

export default PreviewWebsite;