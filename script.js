      // Select all span elements inside the title
      const dots = document.querySelectorAll(".title span");

      // Create a master timeline
      const masterTimeline = gsap.timeline({ repeat: -1 }); // Repeat infinitely

      // Add individual animations for each span to the timeline
      dots.forEach((dot, index) => {
        masterTimeline.to(
          dot,
          {
            y: -10, // Move the dot up
            duration: 0.5, // Animation duration
            ease: "power1.inOut", // Smooth easing
            yoyo: true, // Return to original position
            repeat: 1, // Up and down once
            delay:1.2,
          },
          index * 0.5
        ); // Delay each animation by 0.5 seconds
      });