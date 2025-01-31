# Stage 1: Build the application
FROM eclipse-temurin:21-jammy AS build
WORKDIR /workspace/app

# Copy necessary files for building the Java project
COPY gradlew .
# Copy the Gradle wrapper files into the proper subdirectory
COPY gradle/wrapper/gradle-wrapper.properties gradle/wrapper/gradle-wrapper.properties
COPY gradle/wrapper/gradle-wrapper.jar gradle/wrapper/gradle-wrapper.jar

# Ensure the Gradle wrapper is executable (only need to do this once)
RUN chmod +x gradlew

# Copy remaining build files
COPY checkstyle.xml .
COPY build.gradle .
COPY src/ src/

# Build the application using Gradle with no daemon (CI-friendly)
RUN ./gradlew build --no-daemon

# Stage 2: Create the runtime image
FROM eclipse-temurin:21-jammy
WORKDIR /app

# Copy the built JAR from the build stage
COPY --from=build /workspace/app/build/libs/notes-app-1.0.jar .

# Command to run the application.
# For a production container you typically run the jar directly:
CMD ["java", "-jar", "notes-app-1.0.jar"]

# If you need to keep the container running for debugging, you could use:
# CMD ["bash", "-c", "java -jar notes-app-1.0.jar & tail -f /dev/null"]
