import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.

  return (
    <VStack
      align="stretch"
      bg="white"
      borderRadius="lg"
      overflow="hidden"
      boxShadow="md"
    >
      <Image src={imageSrc} height="400px" width="100%" objectFit="cover" />

      <VStack align="stretch" spacing={3} p={4}>
        <Heading size="md" color="black">
          {title}
        </Heading>
        <Text color="gray.500" fontWeight="normal" fontSize="lg">
          {description}
        </Text>

        <HStack spacing={2} pt={2} w="100%">
          <Text fontWeight="medium" color="black" fontSize="lg">
            See more
          </Text>
          <FontAwesomeIcon icon={faArrowRight} size="1x" color="black" />
        </HStack>
      </VStack>
    </VStack>
  );
};

export default Card;
