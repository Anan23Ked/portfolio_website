---
id: "expressions-blog"
title: "Expressions"
subtitle: "On reflecting one's facial expressions."
date: "2026-04-27"
readTime: "8 min"
tags: ["Servos", "Movement", "Camera"]
workId: "Expressions-work"
coverImage: "../images/works_img/expression.jpg"
excerpt: "Mimicking the way people show expresions on their fce. A puppet that moves its facial features to reflect what it sees."
---

Project Link: [Github](https://github.com/Anan23Ked/Facial_expression_detection_Raspberry_Pi)

<div style="font-size: 1.3em; margin-bottom: 20px; font-weight: semi-bold;">What is it to be human?</div>
<div style="font-size: 1.3em; margin-bottom: 20px; font-weight: semi-bold;">To learn and act like one,</div>  If an entity is trying to become one with
human, where all would it learn from. This project is a process that explores how Artificial
Intelligence, having a physical body, a tangible state, learns to act and mimic what it sees.
A child of technology, copying the world around it.
This concept is explored to the various identities that humans have, from their natural
physical form consisting of biologically formed limbs and bodies, to several different ones.
The idea is to track how and where all do human express how they feel and how it varies in
different context.
This is done by using a Raspberry Pi Camera along with processing the live stream of the
camera using a Raspberry Pi.

<div class="responsive-iframe">
  <iframe src="https://www.youtube.com/embed/7TJ29l-0jyE" title="Expressions" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

The project is a live facial expression recognition system developed using Machine Learning
model in real time camera stream. The model was developed and deployed on the Raspberry
Pi device. The model accurately classified 4 classes, namely, happy, sad, angry and neutral.
By being trained on the facial images of people showcasing the 4 emotions. The model was
build using TensorFlow and displayed as a physical output where the classes being processed
were sent as integer values to execute a set of controlled hardware interaction driven by an
ESP32 microcontroller.
The physical output is a 3D printed face with holes made for eyebrows that were connected to
a servo motor to mimic the movements eyebrows make when subjected to facial expressions.
The pupils had little OLED screen behind them to show pupil dilation and contraction
according to the expression. Overall, the product is a face with movable eyebrows to
showcase the classes the RaspberryPi is detecting on the model.
The target users of this prototype is a social place, where people can interact and experience
looking at a familiar looking face reflecting the emotions that the viewer is portraying.
Having this as a piece in galleries or places with visitors, like front/seating areas of a
company, museum would be a refined place to demonstrate both technology and creativity in
a single place

## Technology Used

a. The model was trained locally and built on a 16GB RAM Mac Air notebook using Visual
Studio Code.
b. TensorFlow library used to develop the model from scratch, iterating over parameters and
other variables to get highest result.
c. The developed model is deployed to the Pi using TFLite model compression
d. Deployment Hardware: Raspberry Pi 4 Model B along with Raspberry Pi Camera Module
V2 for camera stream.
e. ESP32 Microcontroller for communicating with the Raspberry Pi to control the hardware
components to produce mechanical movement.
f. Established serial communication between Raspberry Pi and ESP32

## Data Collection

The FER2013 (Facial Expression Recognition 2013) dataset was downloaded from Kaggle
(https://www.kaggle.com/datasets/msambare/fer2013). From this about 400 per class was
used in training and around 200 was used for testing purpose. The below image shows the
class distribution of the dataset and the count in each class.
The images are a 48 by 48 pixels grayscale images of random people.
Some data augmentation was done, like changing brightness, image flipping, increasing and
decreasing contrast along with adding a 10% image rotation.
