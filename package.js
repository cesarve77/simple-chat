Package.describe({
    summary: "Simple chat window. The star point to make your own chat",
    version: "0.5.0",
    name: "cesarve:simple-chat",
    git: "https://github.com/cesarve77/simple-chat"
});
Package.onUse(function (api) {
    api.versionsFrom(['2.8.0', '3.0']);

    api.use([
        'templating',
        'check',
        'ecmascript',
        'jquery',
        'tracker',
        'reactive-var'
    ])
    api.use(['check'], ['server', 'client'])
    // Not imported from the JS modules: Meteor makes the font URLs relative,
    // and in an injected <style> they then resolve against the page's path
    // (e.g. /projects/packages/...). In the app's stylesheet they resolve
    // against the root.
    api.addFiles(['window.css', 'spinner.css'], 'client')
    api.addAssets(['assets/bell.mp3'],'client')
    api.addAssets(['assets/fonts/chat.eot','assets/fonts/chat.woff','assets/fonts/chat.svg','assets/fonts/chat.ttf'],'client')
    api.mainModule('client.js', 'client');
    api.mainModule('server.js', 'server');
});

Npm.depends({
    moment: '2.31.0'
});
