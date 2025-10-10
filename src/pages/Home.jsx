import { Box, Heading, Text, Button, VStack, Image, HStack } from '@chakra-ui/react'
import { Link } from 'react-router-dom'

export const Home = () => {
  return (
    <Box
      minH="100vh"
      bgGradient="linear(to-b, orange.50, white)"
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={6}
    >
      <HStack
        spacing={[6, 12]}
        align="center"
        justify="center"
        flexDir={['column', 'row']}
        maxW="container.lg"
      >
        {/* Left Content */}
        <VStack align="start" spacing={5} maxW="lg">
          <Heading
            as="h1"
            size="2xl"
            color="orange.800"
            fontFamily="serif"
            lineHeight="shorter"
          >
            Welcome to Brew Haven ☕
          </Heading>

          <Text fontSize="lg" color="gray.600">
            Discover the rich aroma and warmth of freshly brewed coffee. <br />
            Sit back, relax, and sip happiness — one cup at a time.
          </Text>

          <Link to="/menu">
            <Button
              colorScheme="orange"
              size="lg"
              px={8}
              shadow="md"
              _hover={{ transform: 'scale(1.05)', shadow: 'xl' }}
              transition="all 0.3s"
            >
              Explore Our Menu
            </Button>
          </Link>
        </VStack>

        {/* Right Side Image */}
        <Image
          src="/coffee-hero.jpeg"
          alt="Coffee Cup"
          boxSize={["250px", "350px"]}
          objectFit="contain"
          borderRadius="lg"
          shadow="md"
        />
      </HStack>
    </Box>
  )
}
