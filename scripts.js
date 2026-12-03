public class DailyActivities {
    public static void main(String[] args) {

        int time = 8;

        switch (time) {
            case 8:
                System.out.println("8am - 10am: Wake up, pray and take breakfast.");
                break;

            case 10:
                System.out.println("10am - 12pm: Attend lectures.");
                break;

            case 12:
                System.out.println("12pm - 2pm: Have lunch and rest.");
                break;

            case 14:
                System.out.println("2pm - 4pm: Do assignments and read.");
                break;

            case 16:
                System.out.println("4pm - 6pm: Exercise, relax and prepare for the evening.");
                break;

            default:
                System.out.println("No activity scheduled.");
        }
    }
}
