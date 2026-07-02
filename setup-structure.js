const fs = require('fs');
const path = require('path');

const files = [
  // app router pages
  'src/app/(auth)/login/page.tsx',
  'src/app/(auth)/signup/page.tsx',
  'src/app/listings/page.tsx',
  'src/app/listings/create/page.tsx',
  'src/app/listings/[id]/page.tsx',
  'src/app/seller/page.tsx',
  'src/app/orders/[id]/page.tsx',

  // components
  'src/components/common/Button.tsx',
  'src/components/common/Input.tsx',
  'src/components/common/Loading.tsx',
  'src/components/common/Modal.tsx',
  'src/components/layout/Navbar.tsx',
  'src/components/layout/Footer.tsx',
  'src/components/listings/ListingCard.tsx',
  'src/components/listings/SearchBar.tsx',
  'src/components/listings/RiskBadge.tsx',
  'src/components/listings/RiskModal.tsx',
  'src/components/orders/OrderStatus.tsx',

  // services
  'src/services/api/ApiClient.ts',
  'src/services/api/AuthApi.ts',
  'src/services/api/ListingApi.ts',
  'src/services/api/OrderApi.ts',
  'src/services/api/SellerApi.ts',
  'src/services/payment/CheckoutFacade.ts',
  'src/services/fraud/RiskService.ts',

  // factories
  'src/factories/ListingFactory.ts',
  'src/factories/OrderFactory.ts',
  'src/factories/BadgeFactory.ts',

  // builders
  'src/builders/ListingBuilder.ts',
  'src/builders/OrderBuilder.ts',

  // adapters
  'src/adapters/ListingAdapter.ts',
  'src/adapters/OrderAdapter.ts',
  'src/adapters/ApiResponseAdapter.ts',

  // strategies
  'src/strategies/RiskDisplayStrategy.ts',
  'src/strategies/CheckoutStrategy.ts',
  'src/strategies/SearchStrategy.ts',

  // state
  'src/state/OrderState.ts',
  'src/state/PendingState.ts',
  'src/state/PaidState.ts',
  'src/state/EscrowState.ts',
  'src/state/DeliveredState.ts',
  'src/state/DisputedState.ts',

  // observers
  'src/observers/EventBus.ts',
  'src/observers/OrderObserver.ts',
  'src/observers/ListingObserver.ts',

  // commands
  'src/commands/CheckoutCommand.ts',
  'src/commands/ConfirmDeliveryCommand.ts',
  'src/commands/DispatchOrderCommand.ts',
  'src/commands/ReportListingCommand.ts',

  // decorators
  'src/decorators/AuthDecorator.ts',
  'src/decorators/LoggingDecorator.ts',
  'src/decorators/RetryDecorator.ts',

  // proxy
  'src/proxy/AuthProxy.ts',
  'src/proxy/ApiProxy.ts',

  // mediator
  'src/mediator/MarketplaceMediator.ts',
  'src/mediator/SellerMediator.ts',

  // chain
  'src/chain/RequestHandler.ts',
  'src/chain/AuthHandler.ts',
  'src/chain/ValidationHandler.ts',
  'src/chain/ErrorHandler.ts',

  // hooks
  'src/hooks/useListings.ts',
  'src/hooks/useOrders.ts',
  'src/hooks/useSeller.ts',
  'src/hooks/useAuth.ts',

  // context
  'src/context/AuthContext.tsx',
  'src/context/OrderContext.tsx',
  'src/context/ListingContext.tsx',

  // models
  'src/models/Listing.ts',
  'src/models/Order.ts',
  'src/models/User.ts',

  // repositories
  'src/repositories/ListingRepository.ts',
  'src/repositories/OrderRepository.ts',
  'src/repositories/SellerRepository.ts',

  // lib
  'src/lib/constants.ts',
  'src/lib/routes.ts',
  'src/lib/utils.ts',
  'src/lib/config.ts',

  // types
  'src/types/listing.ts',
  'src/types/order.ts',
  'src/types/api.ts',

  // mocks
  'src/mocks/listings.ts',
  'src/mocks/orders.ts',

  // tests placeholder
  'src/tests/.gitkeep',
];

let created = 0;
let skipped = 0;

files.forEach((relativePath) => {
  const fullPath = path.join(__dirname, relativePath);
  const dir = path.dirname(fullPath);

  fs.mkdirSync(dir, { recursive: true });

  if (fs.existsSync(fullPath)) {
    skipped++;
  } else {
    fs.writeFileSync(fullPath, '// TODO\n');
    created++;
  }
});

console.log(`Done. Created ${created} files, skipped ${skipped} (already existed).`);