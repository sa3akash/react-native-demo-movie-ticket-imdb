import { NavigatorScreenParams } from '@react-navigation/native';

type TabParamList = {
  Home: undefined;
  Search: { search: string };
  Ticket: undefined;
  User: undefined;
};

type RootStackParamList = {
  TabNavigator: NavigatorScreenParams<TabParamList>;
  MovieDetails: { movieId: string; movieTitle: string };
  SeatBooking: { movieId: string; seatCount: number };
  ActorDetails: { personId: number; personName: string };
};

// Update the global augmentation to include BOTH
declare global {
  namespace ReactNavigation {
    // By extending both, 'Search' becomes a valid top-level destination
    interface RootParamList extends RootStackParamList, TabParamList {}
  }
}
