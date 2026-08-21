import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'NoolNest Online Book Store API',
      version: '1.0.0',
      description: 'Complete API documentation for NoolNest Online Book Store backend services.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development Server',
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token in the format: Bearer <token>',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid', example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11' },
            name: { type: 'string', example: 'Admin User' },
            email: { type: 'string', format: 'email', example: 'barthi@gmail.com' },
            role: { type: 'string', enum: ['USER', 'ADMIN'], example: 'ADMIN' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
          },
        },
        Category: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid', example: '11111111-1111-1111-1111-111111111111' },
            name: { type: 'string', example: 'Programming' },
            description: { type: 'string', example: 'Books on software development' },
            created_at: { type: 'string', format: 'date-time' },
          },
        },
        Book: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid', example: 'c8f74a00-1111-2222-3333-444455556666' },
            title: { type: 'string', example: 'Clean Code' },
            author: { type: 'string', example: 'Robert C. Martin' },
            description: { type: 'string', example: 'A Handbook of Agile Software Craftsmanship' },
            category_id: { type: 'string', format: 'uuid', example: '11111111-1111-1111-1111-111111111111' },
            category_name: { type: 'string', example: 'Programming' },
            price: { type: 'number', format: 'float', example: 599.00 },
            stock: { type: 'integer', example: 25 },
            rating: { type: 'number', format: 'float', example: 4.8 },
            image_url: { type: 'string', example: 'https://images.unsplash.com/photo-1532012197267-da84d127e765' },
            published_year: { type: 'integer', example: 2008 },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
          },
        },
        CartItem: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            cart_id: { type: 'string', format: 'uuid' },
            book_id: { type: 'string', format: 'uuid' },
            quantity: { type: 'integer', example: 2 },
            book_title: { type: 'string', example: 'Clean Code' },
            author: { type: 'string', example: 'Robert C. Martin' },
            price: { type: 'number', example: 599.00 },
            stock: { type: 'integer', example: 25 },
            image_url: { type: 'string' },
            total_price: { type: 'number', example: 1198.00 },
          },
        },
        Cart: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            user_id: { type: 'string', format: 'uuid' },
            items: {
              type: 'array',
              items: { $ref: '#/components/schemas/CartItem' },
            },
            subtotal: { type: 'number', example: 1198.00 },
            total: { type: 'number', example: 1198.00 },
          },
        },
        OrderItem: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            order_id: { type: 'string', format: 'uuid' },
            book_id: { type: 'string', format: 'uuid' },
            book_title: { type: 'string', example: 'Clean Code' },
            quantity: { type: 'integer', example: 2 },
            unit_price: { type: 'number', example: 599.00 },
            total_price: { type: 'number', example: 1198.00 },
          },
        },
        Order: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            user_id: { type: 'string', format: 'uuid' },
            total_amount: { type: 'number', example: 1648.00 },
            payment_method: { type: 'string', enum: ['COD', 'MOCK_PAYMENT'], example: 'COD' },
            payment_status: { type: 'string', enum: ['Pending', 'Paid', 'Failed', 'Refunded'], example: 'Pending' },
            order_status: { type: 'string', enum: ['Pending', 'Processing', 'Confirmed', 'Delivered', 'Cancelled'], example: 'Pending' },
            customer_name: { type: 'string', example: 'John Doe' },
            phone: { type: 'string', example: '9876543210' },
            address: { type: 'string', example: '123 Main Street' },
            city: { type: 'string', example: 'Chennai' },
            pincode: { type: 'string', example: '600001' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
            order_items: {
              type: 'array',
              items: { $ref: '#/components/schemas/OrderItem' },
            },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'John Doe' },
            email: { type: 'string', format: 'email', example: 'john@example.com' },
            password: { type: 'string', format: 'password', example: 'password123' },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'barthi@gmail.com' },
            password: { type: 'string', format: 'password', example: '123456' },
          },
        },
        CreateBookRequest: {
          type: 'object',
          required: ['title', 'author', 'price', 'stock'],
          properties: {
            title: { type: 'string', example: 'Clean Code' },
            author: { type: 'string', example: 'Robert C. Martin' },
            description: { type: 'string', example: 'Agile Software Craftsmanship handbook' },
            category_id: { type: 'string', format: 'uuid', example: '11111111-1111-1111-1111-111111111111' },
            price: { type: 'number', example: 599.00 },
            stock: { type: 'integer', example: 25 },
            rating: { type: 'number', example: 4.8 },
            image_url: { type: 'string', example: 'https://images.unsplash.com/photo-1532012197267-da84d127e765' },
            published_year: { type: 'integer', example: 2008 },
          },
        },
        UpdateBookRequest: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            author: { type: 'string' },
            description: { type: 'string' },
            category_id: { type: 'string', format: 'uuid' },
            price: { type: 'number' },
            stock: { type: 'integer' },
            rating: { type: 'number' },
            image_url: { type: 'string' },
            published_year: { type: 'integer' },
          },
        },
        AddCartItemRequest: {
          type: 'object',
          required: ['book_id'],
          properties: {
            book_id: { type: 'string', format: 'uuid', example: 'c8f74a00-1111-2222-3333-444455556666' },
            quantity: { type: 'integer', example: 1, default: 1 },
          },
        },
        UpdateCartItemRequest: {
          type: 'object',
          required: ['quantity'],
          properties: {
            quantity: { type: 'integer', example: 2 },
          },
        },
        CreateOrderRequest: {
          type: 'object',
          required: ['customer_name', 'phone', 'address', 'city', 'pincode'],
          properties: {
            customer_name: { type: 'string', example: 'John Doe' },
            phone: { type: 'string', example: '9876543210' },
            address: { type: 'string', example: '123 Main Street' },
            city: { type: 'string', example: 'Chennai' },
            pincode: { type: 'string', example: '600001' },
            payment_method: { type: 'string', enum: ['COD', 'MOCK_PAYMENT'], example: 'COD' },
          },
        },
        UpdateOrderStatusRequest: {
          type: 'object',
          required: ['status'],
          properties: {
            status: {
              type: 'string',
              enum: ['Pending', 'Processing', 'Confirmed', 'Delivered', 'Cancelled'],
              example: 'Processing',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Error description' },
          },
        },
      },
    },
  },
  apis: ['./backend/src/routes/*.js', './src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

export const setupSwagger = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'NoolNest API Documentation',
  }));
  app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });
};
