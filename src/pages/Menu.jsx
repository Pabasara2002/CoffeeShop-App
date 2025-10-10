import { useState } from 'react'
import {
  Container, Center, Heading, Text, Button,
  SimpleGrid, Box, Image, VStack, HStack, Divider, Badge, useToast
} from '@chakra-ui/react'

export const Menu = () => {
  const [selectedItems, setSelectedItems] = useState([])
  const toast = useToast()

  const coffees = [
    { id: 1, name: 'Espresso', price: 450, img: '/Espresso.jpeg' },
    { id: 2, name: 'Cappuccino', price: 550, img: '/Cappuccino.jpeg' },
    { id: 3, name: 'Latte', price: 500, img: '/Latte.jpeg' },
    { id: 4, name: 'Mocha', price: 600, img: '/Mocha.jpeg' },
  ]

  const toggleSelect = (coffee) => {
    const alreadySelected = selectedItems.find((item) => item.id === coffee.id)
    if (alreadySelected) {
      setSelectedItems(selectedItems.filter((item) => item.id !== coffee.id))
      toast({
        title: `${coffee.name} removed from cart.`,
        status: 'info',
        duration: 1500,
        isClosable: true,
      })
    } else {
      setSelectedItems([...selectedItems, coffee])
      toast({
        title: `${coffee.name} added to cart!`,
        status: 'success',
        duration: 1500,
        isClosable: true,
      })
    }
  }

  const total = selectedItems.reduce((sum, item) => sum + item.price, 0)

  return (
    <Container maxW="container.lg" py={8}>
      {/* Header */}
      <Center mb={4} flexDir="column">
        <Heading as="h1" size="2xl" color="orange.800" fontFamily="serif">
          ☕ Brew Haven Coffee Shop
        </Heading>
        <Text fontSize="lg" color="gray.600" mt={2}>
          Freshly brewed happiness — one cup at a time.
        </Text>
      </Center>

      {/* Cart Info */}
      <Center mt={4}>
        <Text fontWeight="bold" color="green.700">
          🛒 Cart Items: {selectedItems.length}
        </Text>
      </Center>

      <Divider my={6} />

      {/* Menu Grid */}
      <SimpleGrid columns={[1, 2, 2]} spacing={6}>
        {coffees.map((coffee) => {
          const isSelected = selectedItems.some((item) => item.id === coffee.id)
          return (
            <Box
              key={coffee.id}
              p={4}
              shadow="md"
              borderWidth="1px"
              rounded="lg"
              borderColor={isSelected ? 'orange.400' : 'gray.200'}
              bg={isSelected ? 'orange.50' : 'white'}
              transition="all 0.3s"
              _hover={{ transform: 'translateY(-5px)', shadow: 'xl' }}
            >
              <VStack>
                <Image
                  src={coffee.img}
                  alt={coffee.name}
                  boxSize="150px"
                  objectFit="cover"
                  borderRadius="md"
                />
                <Heading as="h3" size="md" color="brown.700">
                  {coffee.name}
                </Heading>
                <Text color="gray.600">Rs. {coffee.price}.00</Text>

                {isSelected && (
                  <Badge colorScheme="orange" variant="solid">
                    Selected
                  </Badge>
                )}

                <Button
                  colorScheme={isSelected ? 'gray' : 'orange'}
                  width="full"
                  onClick={() => toggleSelect(coffee)}
                >
                  {isSelected ? 'Remove' : 'Add to Cart'}
                </Button>
              </VStack>
            </Box>
          )
        })}
      </SimpleGrid>

      <Divider my={8} />

      {/* Cart Summary */}
      <Center flexDir="column">
        <Heading as="h2" size="lg" color="orange.800" mb={2}>
          🧾 Cart Summary
        </Heading>
        <Text fontSize="md" color="gray.700">
          {selectedItems.length > 0
            ? `${selectedItems.length} item(s) — Total: Rs. ${total}.00`
            : 'Your cart is empty.'}
        </Text>
        {selectedItems.length > 0 && (
          <Button mt={4} colorScheme="orange" size="lg">
            Proceed to Checkout
          </Button>
        )}
      </Center>

      <Divider my={8} />

      {/* Footer */}
      <Center>
        <HStack spacing={3}>
          <Text fontSize="sm" color="gray.500">
            © 2025 Brew Haven | Made with ❤️ using React + Chakra UI
          </Text>
        </HStack>
      </Center>
    </Container>
  )
}
