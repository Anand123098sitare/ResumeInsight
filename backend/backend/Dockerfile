# ── Stage 1: Build ───────────────────────────────────────────────────────────
FROM eclipse-temurin:17-jdk-alpine AS builder
WORKDIR /app
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN chmod +x mvnw && ./mvnw dependency:go-offline -B
COPY src ./src
RUN ./mvnw package -DskipTests -B

# ── Stage 2: Run ─────────────────────────────────────────────────────────────
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

RUN addgroup -S hiresense && adduser -S hiresense -G hiresense
USER hiresense

COPY --from=builder /app/target/*.jar app.jar

EXPOSE 10000

ENTRYPOINT ["java", \
  "-Dspring.profiles.active=${SPRING_PROFILE:default}", \
  "-Djava.security.egd=file:/dev/./urandom", \
  "-Dserver.port=${PORT:-10000}", \
  "-jar", "app.jar"]