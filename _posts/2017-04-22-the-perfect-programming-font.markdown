---
layout: post
title: "The perfect programming font?"
description: "So let's talk about one of these little things I can obsess about: fonts."
image: "/img/posts/iosevka.png"
date: 2017-04-22 21:49:00
categories: software
location: Rio de Janeiro, Brazil
tags: font, programming
---

Ok I'll share a secret here: I have a tendency to obsess over little details. A <a href="http://www.azlyrics.com/lyrics/poetsofthefall/stay.html" target="_blank">poet</a> once said "it's the little things that make the world", and this is one of the greatest truths to me.

So let's talk about one of these little things I can obsess about: fonts.

<!--more-->

After having spent way more time than I probably should searching for the perfect programming font, I have come up with some candidates. My criteria includes first and foremost readability, but also character proportions, slashed/dotted zeros, l (L) vs I, and yes, even beauty.

One of the first fonts I remember using other than the Windows' default <a href="https://en.wikipedia.org/wiki/Consolas" target="_blank">Consolas</a> was <a href="http://nodnod.net/2009/feb/12/adding-straight-single-and-double-quotes-inconsola/" target="_blank">Inconsolata-dz</a> (a variant of <a href="https://fonts.google.com/specimen/Inconsolata" target="_blank">Inconsolata</a>). It is a readable and beautiful font, but one of the little things that annoy me is the width and character spacing, which tends to spread stuff horizontally more than I'd like.

Then I tried <a href="https://en.wikipedia.org/wiki/Monaco_(typeface)" target="_blank">Monaco</a>, a font that ships with macOS (except I put it on Windows). It's a very stylish one, for sure. I used it for quite a while, until I got annoyed by it's, how should I put it, "opinionated" style. I don't know, it's as if it's simply too stylish for a programming font. By the way, check out <a href="http://eurofurence.net/monofur.html" target="_blank">monofur</a> if you DO like your stylish programming fonts.

Then I did try <a href="https://adobe-fonts.github.io/source-code-pro/" target="_blank">Source Code Pro</a> for a while, but felt it suffered from the same problem as the Inconsolata family.

I stumbled upon <a href="http://madmalik.github.io/mononoki/">mononoki</a>, an awesome font. I ended up not using it after having <a href="https://github.com/madmalik/mononoki/issues/38#issuecomment-225941213" target="_blank">some problems</a> with JetBrains software, but I still think it's a great font. Readable, good spacing, pleasant to look at.

I believe that's around the time when I found about <a href="https://en.wikipedia.org/wiki/Typographic_ligature" target="_blank">font ligatures</a>. What it does is merge multiple characters into one, useful to turn stuff like <i>==</i>, <i>&gt;=</i> and <i>=&lt;</i> that we use all the time into more pleasant-looking glyphs. So, the first ones I tried were <a href="https://github.com/tonsky/FiraCode" target="_blank">Fira Code</a> and <a href="http://larsenwork.com/monoid/" target="_blank">Monoid</a>. The problem is that, while the ligatures are pretty cool, for some reason I couldn't get myself into liking these fonts' styles.

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/firacode.png" target="_blank"><img alt="A grid of the words FIRA CODE and ligature samples such as not-equal, arrows and ++, in several colour schemes" src="{{ site.baseurl }}/img/posts/firacode.png" width="814" height="460" decoding="async"/></a>
    <p class="post-image-caption">Ligatures!</p>
</div>

At this moment I felt like I've seen it all. As if I had mastered the <a href="http://www.taobackup.com" target="_blank">Tao of Backup</a>, but for fonts. That's when I stumbled upon <a href="http://input.fontbureau.com/" target="_blank">Input</a>. It's a non-<a href="https://en.wikipedia.org/wiki/Monospaced_font" target="_blank">monospace</a> programming font. The blasphemy, right?! What about our carefully aligned ASCII art? Well, turns out you don't really NEED a monospace font to program. It's not like Sublime Text will yell at you or something. No, really, I promise. While I didn't particularly enjoy Input's look and eventually dropped it, I felt it's a very important turning point for programming font development. You can design a font for programming and have it not be monospaced. I hope we get to see more of these with time...

So, what am I using right now? I'm currently testing this font called <a href="https://be5invis.github.io/Iosevka/" target="_blank">Iosevka</a>. It's a beautiful and readable font, and a pretty narrow one. Maybe a little bit TOO narrow, but I like it. Oh yes, it has ligatures too. Currently pairing it with the <a href="https://marketplace.visualstudio.com/items?itemName=idleberg.hopscotch" target="_blank">Hopscotch</a> theme for <a href="https://code.visualstudio.com/" target="_blank">Visual Studio Code</a> (Yes, I think it's better than Sublime Text, Atom and Brackets. No, it's not a bloated mess like Visual Studio). I think it's one of the most readable and pleasant-looking combos I've come up with so far.

My conclusion to this topic is that there's no conclusion. Fonts are a very personal thing, people have different priorities and different aesthetics standards. So I encourage you to try out all these fonts and more to find the one that suits you the best. If you do, please report back in the comments!

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/iosevka.png" target="_blank"><img alt="Visual Studio Code editing an HTML blog post set in the Iosevka font, with the dark Hopscotch theme" src="{{ site.baseurl }}/img/posts/iosevka.png" width="751" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Hopscotch + Iosevka in Visual Studio Code</p>
</div>
