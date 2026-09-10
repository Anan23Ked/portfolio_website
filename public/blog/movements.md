---
id: "Movements-blog"
title: "Movements"
subtitle: "On seeing patterns made by people's paths"
date: "2026-07-16"
readTime: "8 min"
tags: ["Servos", "Movement", "Camera"]
workId: "movements-work"
coverImage: "../images/works_img/hehe.jpeg"
coverImageHome: "../images/works_img/movements-main.jpeg"
excerpt: What if we could see the patterns we make when we walk around in a space"
---
Project Link: [Github](https://github.com/Anan23Ked/movements)
### What if we could see the patterns we make when we walk around in a space? 
 
This kinetic installation explores how people walk and navigate their way inside a space, making it interactive yet rooted at the concept of physicalizing data that helps us make sense of ourselves and our environment. 

<div class="responsive-iframe">
  <iframe
    src="https://www.youtube.com/embed/4x7sl4iV2QA"
    title="YouTube video"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
  ></iframe>
</div>

But why stop at numbers alone? 

Make data intuitive 

make it fun,  

make it welcoming, 

and make the invisible, visible. 

 

I believe that we are art. 
And we do things that are artful unconsciously, yet that is not visible for us, as participants and viewers embodied within the same form. So, what can I contribute to this space that changes how we perceive ourselves and the space we exist in?  

Show people how they themselves carry beauty in the way they simply exist? 

 

Movements was inspired by so many different concepts and practices. From technology, mechanics, data to art, interactivity, and human behaviour. The idea was to bridge the gap between everyday human movement as a form of data and show how people respond to spaces while occupying it. The relationship between people and spaces unfolded as a physical response that is not static.  

 

## So what does Movements do? 

The work responds to how people navigate and move around inside a space by assessing the location of the person with respect to the room and convert the values into specific (x,y) coordinates that triggers a kinetic installation of “tiles” that tilt at the presence of a person, indicating the 3-dimensional spatial positioning of a room onto a vertical surface. Each tile represents a certain square meter of area on the floor and is activated when someone traverses through it.  

Ultimately, leaving a trail of the paths that people have covered inside the space, which, reveals a lot about the people and their preferences to thread within the built environment. 

 

## The Art 

Kinetic installation is an expression within installation art, where dynamic motion sits as the core element, transforming over time and creating an evolving relationship between the artwork, its surroundings and the viewer. Here, visitors naturally become part of the artwork through their presence and movement, without bearing the cognitive load of deliberately interacting with the piece. Their actions nevertheless influence the artwork, creating a reciprocal relationship between the viewer and the installation. In this way, the work engages both active and passive participants, allowing the relationship between people d their actions to emerge naturally through their presence and movement within the space.  

 <div style=" display: flex; justify-content: center; align-items: center;">
<img src="../images/blog_images/movements/tile.png" alt="Tile" style="max-width: 100%; height: auto;" />
</div>

## The Tech 

Technology is the input connectivity layer to produce the output one sees. Rooted in transforming complex sensing architecture into simple, privacy preserving, low-cost system, this approach became a technical principle that I consistently abided by throughout the development of the installation. Threading along system constrains to deploy this module within temporary exhibition setups, where infrastructure needs to remain flexible, portable and cost-effective due to changing nature of these spaces and their layouts.  

The system brings together computer vision, spatial tracking, detection model and seamless wireless communication into Single Board Computer to create a distributed sensing and response system. Making the tech and hardware almost invisible to the visitors, while quietly translating activity into visible interactive experience.  

 

## The Data 

Behind the art, the tech, and all the hardware sits what constitutes for a single unit of change, shaped from gathering raw, unprocessed and multi-dimensional structure to a refined shape that feeds the system reliably, smoothened through various sorting and refining code to meet an outcome that is essential.  

From pixel coordinates to real-world coordinates. What consitues as data here is the distances, measured from the point of placement of the sensing module, but combined with offset value to made up for the angular and linear distortion encountered due to the physical placement of the camera within the space.  

A single camera covers a section of the space that is visivble to its field of view. The camera controlled by the RaspberryPi analyses for any human detected and derives the distance from their position to the base of the camera mounted spot. This value is fine-tuned to match the dimensions of the room, providing with a (x,y) location positioning that is displayed intuitively and becomes the processed output data, capable of triggering change. 

 

## ...And the prettiest (messiest) part
## The Making!!

I sketched, designed and built (iterated a dozen times) 64 3D printed “tiles” that each sat on top a servo motor, controlling its mechanism.  

 <div style=" display: flex; justify-content: center; align-items: center;">
<img src="../images/blog_images/movements/display_side.png" alt="Tile" style="max-width: 100%; height: auto;" />
</div>
Designed a holder for the servo motors, with enough room for the pin movement and calibrated the design spacing and height to get most efficient movement without knocking over other tiles.  
 <div style=" display: flex; justify-content: center; align-items: center;">
<img src="../images/blog_images/movements/servo_holder_plate.png" alt="Tile" style="max-width: 100%; height: auto;" />
</div>
Lazer cut a stencil design of the tile surface flattened out to get cutouts of the gold metal sheets I wanted as a cover for each printed tile and stuck them together with superglue 
 <div style=" display: flex; justify-content: center; align-items: center;">
<img src="../images/blog_images/movements/stencil.jpeg" alt="Tile" style="max-width: 100%; height: auto;" />
</div>

Which I realize wasn't the best of practices, as the glue wasn't as reliable as I hoped, and I got too attached to my tiles (pun intended) 

Designed the parts in such a way, to fix the pieces up them column wise, strengthened and held together by screws. Taking shape from many prototypes with each iteration having something small, yet substantially significant change and shape how the final parts looked.   

### THE REFLECTION

Ultimately, *Movements* revealed that movement is more than a series of coordinates — it is a reflection of how we relate to the spaces around us. By making these otherwise invisible patterns physical, the installation invites us to recognise the beauty and individuality within our everyday behaviours. It also shifts the space from being a passive setting into something that can respond, reflect, and hold traces of those who occupy it.


 

 