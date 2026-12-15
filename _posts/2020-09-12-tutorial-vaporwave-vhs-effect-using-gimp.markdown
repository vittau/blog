---
layout: post
title: "Tutorial: Vaporwave VHS effect using GIMP"
description: "After a while searching for a good vaporwave effect, I ended up deciding to do it myself using GIMP."
image: "/img/posts/vaporwave-final.jpg"
date: 2020-09-12 21:25:00
categories: software
location: Rio de Janeiro, Brazil
tags: gimp, tutorial, photography, postprocessing, vaporwave, retrowave, vhs
---

After a while searching for a good <a href="https://en.wikipedia.org/wiki/Vaporwave" target="_blank">vaporwave</a> effect, I ended up deciding to do it myself using <a href="https://en.wikipedia.org/wiki/GIMP" target="_blank">GIMP</a>.

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-header.jpg" target="_blank"><img alt="A Sony alarm clock showing 5:38, side by side: the original photo and the VHS-styled version" src="{{ site.baseurl }}/img/posts/vaporwave-header.jpg" width="800" height="395" decoding="async"/></a>
    <p class="post-image-caption">Ready for some ａｅｓｔｈｅｔｉｃ?</p>
</div>

<!--more-->

Before we start, I suggest you get in the mood:

<div class="post-image">
    <iframe width="560" height="315" src="https://www.youtube.com/embed/bAgmGZ9iQ2Y" frameborder="0" allowfullscreen></iframe>
    <p class="post-image-caption">Some classic vaporwave</p>
</div>

Here's our starting image (photography by yours truly):

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-original.jpg" target="_blank"><img alt="A silver Sony alarm clock showing 5:38 in green digits, on a wooden nightstand" src="{{ site.baseurl }}/img/posts/vaporwave-original.jpg" width="460" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">A lovely vintage alarm clock</p>
</div>

Our first step will be to decompose the image into the <a href="https://en.wikipedia.org/wiki/YCbCr" target="_blank">YCbCr</a> color space, which is how video is actually stored (analogically) on an actual VHS tape. We will need to process each channel separately to achieve an authentic effect.

<b>Colors > Components > Decompose...</b>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step1.png" target="_blank"><img alt="GIMP&#x27;s Decompose dialog with the colour model set to YCbCr ITU R470, over the alarm clock photo" src="{{ site.baseurl }}/img/posts/vaporwave-step1.png" width="540" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Decompose the image into YCbCr ITU R470</p>
</div>

Next, we add a bit of <a href="https://en.wikipedia.org/wiki/Gaussian_noise" target="_blank">noise</a> to the luma channel only. It will be smoothed out later.

<b>Filters > Noise > RGB Noise...</b>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step2.png" target="_blank"><img alt="GIMP&#x27;s RGB Noise dialog over a greyscale close-up of the clock&#x27;s display" src="{{ site.baseurl }}/img/posts/vaporwave-step2.png" width="623" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Add a bit of gaussian noise to the luma channel</p>
</div>

After that, it's time for good ol' <a href="https://en.wikipedia.org/wiki/Gaussian_blur" target="_blank">gaussian blur</a> on the luma channel. Take note of the values, they will be different later on for the chroma channels due to the effect of <a href="en.wikipedia.org/wiki/Chroma_subsampling" target="_blank">chroma subsampling</a> in actual VHS.

<b>Filters > Blur > Gaussian Blur...</b>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step3.png" target="_blank"><img alt="GIMP&#x27;s Gaussian Blur dialog over the greyscale luma channel" src="{{ site.baseurl }}/img/posts/vaporwave-step3.png" width="636" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Some gaussian blur to the luma channel</p>
</div>

It's time for the <a href="https://en.wikipedia.org/wiki/Unsharp_masking" target="_blank">unsharp mask</a> (a.k.a. sharpening). Turns out <a href="https://en.wikipedia.org/wiki/Videocassette_recorder" target="_blank">VCRs</a> add some rudimentary sharpening to the luma channel to attempt to alleviate some of the blurriness. It introduces the halo effects we are used to seeing in VHS footage.

<b>Filters > Enhance > Sharpen (Unsharp Mask)...</b>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step4.png" target="_blank"><img alt="GIMP&#x27;s Unsharp Mask dialog over the greyscale luma channel" src="{{ site.baseurl }}/img/posts/vaporwave-step4.png" width="631" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Unsharp mask for some nice halos</p>
</div>

This might be a good opportunity for a bit of a curve adjustment on the luma channel. VHS doesn't have that great dynamic range, let's replicate some of that.

<b>Colors > Curves...</b>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step5.png" target="_blank"><img alt="GIMP&#x27;s Curves dialog with an S-shaped curve, over the luma channel" src="{{ site.baseurl }}/img/posts/vaporwave-step5.png" width="626" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Adjust the curves of the luma channel</p>
</div>

Now it's time to add gaussian blur to both of the color channels. Repeat this process for both the redness and blueness channels.

<b>Filters > Blur > Gaussian Blur...</b>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step6.png" target="_blank"><img alt="GIMP&#x27;s Gaussian Blur dialog over a strongly blurred colour channel" src="{{ site.baseurl }}/img/posts/vaporwave-step6.png" width="623" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Some gaussian blur to the color channels</p>
</div>

We will shift the blueness channel a bit to the left to reproduce some of the fringing distortion that usually appears during the reconstruction of the signal. It's similar to <a href="https://en.wikipedia.org/wiki/Purple_fringing" target="_blank">purple fringing</a> in photography, albeit with a different cause.

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step7.png" target="_blank"><img alt="GIMP&#x27;s layers panel with the luma-y470, blueness-cb470 and redness-cr470 layers, the blueness layer shifted to the left" src="{{ site.baseurl }}/img/posts/vaporwave-step7.png" width="415" height="199" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Moved the blueness channel a bit to the left</p>
</div>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step8.png" target="_blank"><img alt="GIMP&#x27;s layer menu with Layer to Image Size highlighted" src="{{ site.baseurl }}/img/posts/vaporwave-step8.png" width="327" height="142" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Set 'Layer to image size' to flatten the layer shift</p>
</div>

We are ready to recompose the image onto RGB again.

<b>Colors > Components > Compose...</b>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step9.png" target="_blank"><img alt="GIMP&#x27;s Compose dialog recombining the three YCbCr ITU R470 layers" src="{{ site.baseurl }}/img/posts/vaporwave-step9.png" width="626" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Recompose the image from YCbCr ITU R470 back to RGB</p>
</div>

Now comes the overkill programmer part. I have made a <a href="https://en.wikipedia.org/wiki/Node.js" target="_blank">Node</a> (or <a href="https://en.wikipedia.org/wiki/Deno_(software)" target="_blank">Deno</a>) script, which is available <a href="https://gist.github.com/vittau/4adda9c2d51de49a15d4011456e50fd8" target="_blank">here</a>, to generate a Curve Bend tool <i>.points</i> file. This tool is used to add line distortions to the image, which we will use to mimic VHS tearing caused by tape degradation.

You can run it like this:

<pre><code class="shell">$ node vhs.js >> vhs-curve-bend.points</code></pre>

Or you can just use <a href="{{ site.baseurl }}/other/vhs-curve-bend.points" target="_blank">my <i>.points</i> file</a> if you really can't be bothered.

And then you can load it into the Curve Bend tool. Don't forget to set the "Curve Type" to "Free".

<b>Filters > Distorts > Curve Bend...</b>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step10.png" target="_blank"><img alt="A text file that starts with POINTFILE_CURVE_BEND and VERSION 1.0, followed by a list of VAL_Y 127 lines" src="{{ site.baseurl }}/img/posts/vaporwave-step10.png" width="227" height="379" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Example output of the script (there are 256 values in total)</p>
</div>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step11.png" target="_blank"><img alt="GIMP&#x27;s Curve Bend dialog with a preview of the clock photo, back in colour" src="{{ site.baseurl }}/img/posts/vaporwave-step11.png" width="706" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Curve bend tool</p>
</div>

To increase the vaporwave factor we can add a bit of color balance effects and reduce saturation.

<b>Colors > Color Balance...</b>
<br />
<b>Colors > Saturation...</b>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step12.png" target="_blank"><img alt="GIMP&#x27;s Color Balance dialog adjusting the highlights, over the colour photo" src="{{ site.baseurl }}/img/posts/vaporwave-step12.png" width="652" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Color balance: shift highlights to magenta</p>
</div>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step13.png" target="_blank"><img alt="GIMP&#x27;s Color Balance dialog adjusting the midtones, over the colour photo" src="{{ site.baseurl }}/img/posts/vaporwave-step13.png" width="654" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Color balance: shift midtones to cyan</p>
</div>

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-step14.png" target="_blank"><img alt="GIMP&#x27;s Saturation dialog with the scale lowered, over the colour photo" src="{{ site.baseurl }}/img/posts/vaporwave-step14.png" width="691" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Reduce saturation a bit</p>
</div>

And that's it! Here's our final result:

<div class="post-image">
    <a href="{{ site.baseurl }}/img/posts/vaporwave-final.jpg" target="_blank"><img alt="The alarm clock photo after the effect: soft, colour-shifted and smeared like a VHS tape" src="{{ site.baseurl }}/img/posts/vaporwave-final.jpg" width="460" height="460" loading="lazy" decoding="async"/></a>
    <p class="post-image-caption">Our vaporwave'd up photo</p>
</div>

For great vaporwave.
