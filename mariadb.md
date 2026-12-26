# MariaDB (official Docker image) upstream notes

Fetched 2026-12-26T11:26:53.080Z. Cite the Source URL of the section you used, never this file.

## https://mariadb.com/docs/release-notes/community-server

Source: https://mariadb.com/docs/release-notes/community-server

- - - - - - - - - - - - - - - Community Server Release Notes | Release Notes | MariaDB Documentation- - - - - - - -
For the complete documentation index, see llms.txt. Markdown versions of documentation pages are available by appending .md to page URLs.
Skip to contentWebinar | Built for the Agentic Era: Introducing MariaDB Enterprise Platform 2027Watch now

- MariaDB Release Notes
- Download Latest Releases
- Enterprise Server Release Notes
- Community Server Release Notes- About
- All Releases
- Release Notes - MariaDB 13.2 Series
- Release Notes - MariaDB 13.1 Series
- Release Notes - MariaDB 13.0 Series
- Release Notes - MariaDB 12.3 Series
- Release Notes - MariaDB 11.8 Series
- Release Notes - MariaDB 11.4 Series
- Release Notes - MariaDB 10.11 Series
- Release Notes - MariaDB 10.6 Series
- Old MariaDB Community Server Releases
- Changelogs

- MaxScale Release Notes
- ColumnStore Release Notes
- Galera Cluster Release Notes
- Connectors Release Notes
- MariaDB Enterprise Kubernetes Operator Release Notes
- MariaDB GridGain 8 Kubernetes Operator Release Notes
- Enterprise Manager Release Notes
- AI Rag Release Notes
- MCP Server Release Notes
- MariaDB Cloud Release Notes
- Control Center Release Notes
- Control Center Agent Release Notes
- Tools Release Notes
- GridGain 9 Release Notes
- GridGain 8 Release Notes

Powered by GitBook

 On this page

This section contains release notes for MariaDB Server releases divided into the major MariaDB series. The latest long-term stable series is MariaDB 12.3 (maintained for three years), the current rolling release is MariaDB 13.1, and the current development release is MariaDB 13.2.

### About
-

Release Criteria

-

Release Model

-

Compatibility & Differences

-

Platform Deprecation Policy

-

Feature Deprecation Policy

-

Maintenance Policy

-

Security Vulnerabilities (CVE) Fixed in MariaDB Community Server

### Current Releases
-

MariaDB 13.2 Series

-

MariaDB 13.1 Series

-

MariaDB 13.0 Series

-

MariaDB 12.3 Series

-

MariaDB 11.8 Series

-

MariaDB 11.4 Series

-

MariaDB 10.11 Series

-

MariaDB 10.6 Series

### Old Releases
-

Old MariaDB Community Server Releases

This page is licensed: CC BY-SA / Gnu FDL

PreviousRelease Notes for MariaDB Enterprise Server 10.2.25-1
NextAbout

Last updated 1 month ago
Was this helpful?

- About
- Current Releases
- Old Releases

Was this helpful?

## https://hub.docker.com/_/mariadb

Source: https://hub.docker.com/_/mariadb

- - - - mariadb - Official Image | Docker Hub- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

### mariadb
Docker Official Image
•1B+
•Star this content6.1K

MariaDB Server is a high performing open source relational database, forked from MySQL.
Databases & storage

OverviewTags

## mariadb Docker official image overview
Tag13.2.1-ubi10-rc

#### ⁠Quick reference

-
Maintained by:

MariaDB Foundation⁠, MariaDB plc⁠, with contributions from our community⁠

-
Where to get help:

Database Adminstrators (Stack Exchange)⁠, MariaDB Knowledge Base⁠ (Ask a Question here⁠).

Also see the "Getting Help with MariaDB" article on the MariaDB Knowledge Base⁠.

#### ⁠Supported tags and respective Dockerfile links

Note: the description for this image is longer than the Hub length limit of 25000, so the "Supported tags" list has been trimmed to compensate.  See also docker/hub-feedback#238⁠ and docker/roadmap#475⁠.

- See "Supported tags and respective Dockerfile links" at https://github.com/docker-library/docs/tree/master/mariadb/README.md⁠

#### ⁠Quick reference (cont.)

-
Where to file issues:

Issues can be filed on https://jira.mariadb.org/⁠ under the "MDEV" Project and "Docker" Component, or on GitHub⁠

-
Supported architectures: (more info⁠)

amd64⁠, arm64v8⁠, ppc64le⁠, s390x⁠

-
Published image artifact details:

repo-info repo&#x27;s repos/mariadb/ directory⁠ (history⁠)

(image metadata, transfer size, etc)

-
Image updates:

official-images repo&#x27;s library/mariadb label⁠

official-images repo&#x27;s library/mariadb file⁠ (history⁠)

-
Source of this description:

docs repo&#x27;s mariadb/ directory⁠ (history⁠)

#### ⁠What is MariaDB?

MariaDB Server is one of the most popular database servers in the world. It&#x27;s made by the original developers of MySQL and guaranteed to stay open source. Notable users include Wikipedia, DBS Bank, and ServiceNow.

The intent is also to maintain high compatibility with MySQL, ensuring a library binary equivalency and exact matching with MySQL APIs and commands. MariaDB developers continue to develop new features and improve performance to better serve its users.

#### ⁠How to use this image

The mariadb has a number of tags, and of note is latest, as the latest stable version, and lts, as the last long term support release.

Image architecture requirements:

MariaDB versionBaseReleaseamd64 / x86-64aarch64 / arm64ppc64les390x
10.6 / 10.11Ubuntu LTS22.04x86-64 baseline⁠ARMv8-A⁠POWER9+⁠z13+⁠
11.4 - 12.3Ubuntu LTS24.04x86-64 baseline⁠ARMv8-A⁠POWER9+⁠z13+⁠
13.0+Ubuntu LTS26.04x86-64 baseline⁠ARMv8-A⁠POWER9+⁠z15+⁠
10.6 - 11.8RHEL / UBI9x86-64-v2⁠ARMv8.0-A⁠POWER9⁠z14⁠
12.3+RHEL / UBI10x86-64-v3⁠ARMv8.0-A⁠POWER10+⁠z15+⁠

##### ⁠Running the container

###### ⁠Configuration

####### ⁠Port binding

By default, the database running within the container will listen on port 3306. You can expose the container port 3306 to the host port 3306 with the -p 3306:3306 argument to docker run, like the command below:

$ docker run --name some-mariadb -p 3306:3306 mariadb:latest

Copy

###### ⁠Starting using a minimal configuration

The environment variables required to use this image involves the setting of the root user password:

$ docker run --detach --name some-mariadb --env MARIADB_ROOT_PASSWORD=my-secret-pw mariadb:latest

Copy

or:

$ docker run --detach --name some-mariadb --env MARIADB_ALLOW_EMPTY_ROOT_PASSWORD=1 mariadb:latest

Copy

or:

$ docker run --detach --name some-mariadb --env MARIADB_RANDOM_ROOT_PASSWORD=1 mariadb:latest

Copy

... where the container logs will contain the generated root password.

##### ⁠... via docker compose⁠

Example compose.yaml for mariadb:

# Use root/example as user/password credentials
# WARNING: for local testing only. As written, Adminer is published on port 8080 on
# every interface and the root password is "example", so anyone who can reach this
# host on port 8080 can log in to the database as root. Change the password and
# publish the port on localhost only (127.0.0.1:8080:8080) otherwise.

services:

  db:
    image: mariadb
    restart: always
    environment:
      MARIADB_ROOT_PASSWORD: example

  adminer:
    image: adminer
    restart: always
    ports:
      - 8080:8080

Copy

Run docker compose up, wait for it to initialize completely, and visit http://localhost:8080 or http://host-ip:8080 (as appropriate).

###### ⁠Start a mariadb server instance with user, password and database

Starting a MariaDB instance with a user, password, and a database:

$ docker run --detach --name some-mariadb --env MARIADB_USER=example-user --env MARIADB_PASSWORD=my_cool_secret --env MARIADB_DATABASE=exmple-database --env MARIADB_ROOT_PASSWORD=my-secret-pw mariadb:latest

Copy

###### ⁠Start a mariadb server instance in a network

As applications talk to MariaDB, MariaDB needs to start in the same network as the application:

$ docker network create some-network
$ docker run --detach --network some-network --name some-mariadb --env MARIADB_USER=example-user --env MARIADB_PASSWORD=my_cool_secret --env MARIADB_ROOT_PASSWORD=my-secret-pw mariadb:latest
$ docker run --detach --network some-network --name some-application --env APP_DB_HOST=some-mariadb --env APP_DB_USER=example-user --env APP_DB_PASSWD=my_cool_secret some-application

Copy

... where some-network is a newly created network (other than bridge as the default network), some-mariadb is the name you want to assign to your container, my-secret-pw is the password to be set for the MariaDB root user. See the list above for relevant tags to match your needs and environment. some-application and then environment variable APP_DB_HOST, APP_DB_USER and APP_DB_PASSWD are the application&#x27;s configuration for its database connection.

##### ⁠Connect to MariaDB from the MariaDB command line client

The following command starts another mariadb container instance and runs the mariadb command line client against your original mariadb container, allowing you to execute SQL statements against your database instance:

$ docker run -it --network some-network --rm mariadb mariadb -h some-mariadb -u example-user

Copy

... where some-mariadb is the name of your original mariadb container (connected to the some-network Docker network).

This image can also be used as a client for non-Docker or remote instances:

$ docker run -it --rm mariadb mariadb --host <server container IP> --user example-user --password --database test

Copy

That will give you a standard MariaDB prompt. You can test it with:

MariaDB [test]> \s
--------------
mariadb from 12.3.3-MariaDB, client 15.2 for debian-linux-gnu (x86_64) using  EditLine wrapper

Connection id:		5
Current database:	test
Current user:		[email&#160;protected]
SSL:			Cipher in use is TLS_AES_256_GCM_SHA384, cert is OK
Current pager:		stdout
Using outfile:		&#x27;&#x27;
Using delimiter:	;
Server:			MariaDB
Server version:		12.3.3-MariaDB-ubu2404 mariadb.org binary distribution
Protocol version:	10
Connection:		m via TCP/IP
Server characterset:	utf8mb4
Db     characterset:	utf8mb4
Client characterset:	utf8mb4
Conn.  characterset:	utf8mb4
TCP port:		3306
Uptime:			3 min 7 sec

Threads: 1  Questions: 12  Slow queries: 0  Opens: 17  Open tables: 10  Queries per second avg: 0.064
--------------

Copy

... which will give you the version and connection information. You can then use exit to leave the MariaDB command line client and the client container.

More information about the MariaDB command-line client can be found in the MariaDB Documentation : MariaDB Command Line Client⁠.

##### ⁠Container shell access

The docker exec command allows you to run commands inside the running container. The following command line will give you a bash shell inside your mariadb container:

$ docker exec -it some-mariadb bash

Copy

##### ⁠MariaDB-Backup

As MariaDB-Backup is highly coupled with the server version, it can be useful to use the mariadb-backup in the mariadb container of an explicit version:

$ docker run --volume /backup-volume:/backup --rm mariadb:10.6.15 mariadb-backup --help

Copy

##### ⁠Container viewing MariaDB logs

The log is available through Docker&#x27;s container log:

$ docker logs some-mariadb

Copy

##### ⁠Using a custom MariaDB configuration file

Custom configuration files should end in .cnf and be mounted read only at the directory /etc/mysql/conf.d. These files should contain the minimal changes from the MariaDB workload required for your application/environment. A MariaDB configuration file will have a [mariadb] group followed by variable = value settings per Setting Server System Variables⁠ or option-prefix-variable⁠.

The mariadb image configuration contains the Ubuntu MariaDB variables with two custom changes for the container:

- host-cache-size=0⁠

- skip-name-resolve⁠

These disable the authentication of user@hostname users. To re-enable the skip-name-resolve use disable-skip-name-resolve as variable or argument. When enabled, the host-cache-size should be sufficient for the number of containers connecting to the mariadb.

To view the resulting configuration of your mariadb container:

$ docker run --name some-mariadb -v /my/custom:/etc/mysql/conf.d --rm mariadb:latest my_print_defaults --mariadbd

Copy

###### ⁠Configuration without a cnf file

Many configuration options can be passed as flags to mariadbd. This will give you the flexibility to customize the container without needing a cnf file. For example, if you want to run on port 3808 just run the following:

$ docker run --name some-mariadb -e MARIADB_ROOT_PASSWORD=my-secret-pw -d mariadb:latest --port 3808

Copy

If you would like to see a complete list of available options, just run:

$ docker run --rm mariadb:latest --verbose --help

Copy

##### ⁠Environment Variables

When you start the mariadb image, you can adjust the initialization of the MariaDB instance by passing one or more environment variables on the docker run command line. Do note that all of the variables, except MARIADB_AUTO_UPGRADE, will have no effect if you start the container with a data directory that already contains a database. I.e. any pre-existing database will always be left untouched on container startup.

One of MARIADB_RANDOM_ROOT_PASSWORD, MARIADB_ROOT_PASSWORD_HASH, MARIADB_ROOT_PASSWORD or MARIADB_ALLOW_EMPTY_ROOT_PASSWORD (or equivalents, including *_FILE), is required. The other environment variables are optional.

There is a large list of environment variables and the complete list is documented on MariaDB&#x27;s Knowledge Base : MariaDB Server Docker Official Image Environment Variables⁠.

###### ⁠MARIADB_AUTO_UPGRADE

When this environment variable is set, this will run the mariadb-upgrade⁠, if needed, so any changes in the MariaDB system tables required to expose new features will be made. This may impeed some downgrade options⁠. Unless the environment variable MARIADB_DISABLE_UPGRADE_BACKUP is set, there will be a backup of the system tables created as system_mysql_backup_*.sql.zst in the top level of the data directory to assist in the downgrade if needed.

##### ⁠Secrets

As an alternative to passing sensitive information via environment variables, _FILE may be appended to the previously listed environment variables, causing the initialization script to load the values for those variables from files present in the container. In particular, this can be used to load passwords from Docker secrets stored in /run/secrets/<secret_name> files. For example:

$ docker run --name some-mysql -e MARIADB_ROOT_PASSWORD_FILE=/run/secrets/mariadb-root -d mariadb:latest

Copy

#### ⁠Initializing the database contents

When a container is started for the first time, a new database with the specified name will be created and initialized with the provided configuration variables. Furthermore, it will execute files with extensions .sh, .sql, .sql.gz, .sql.xz and .sql.zst that are found in /docker-entrypoint-initdb.d. Files will be executed in alphabetical order. .sh files without file execute permission are sourced rather than executed. You can easily populate your mariadb services by mounting a SQL dump into that directory⁠ and provide custom images⁠ with contributed data. SQL files will be imported by default to the database specified by the MARIADB_DATABASE variable.

#### ⁠Caveats

##### ⁠Where to Store Data

Important note: There are several ways to store data used by applications that run in Docker containers. We encourage users of the mariadb images to familiarize themselves with the options available, including:

- Use a named volume using the container manager to manage the storage of your database data by writing the database files to disk on the host system using its own internal volume management⁠. This is the default and is easy and fairly transparent to the user. The downside is that the files may be hard to locate for tools and applications that run directly on the host system, i.e. outside containers.

- Create a data directory on the host system (outside the container) and mount this to a directory visible from inside the container⁠. This places the database files in a known location on the host system, and makes it easy for tools and applications on the host system to access the files. The downside is that the user needs to make sure that the directory exists, and that e.g. directory permissions and other security mechanisms on the host system are set up correctly.

The Docker documentation is a good starting point for understanding the different storage options and variations, and there are multiple blogs and forum postings that discuss and give advice in this area. We will simply show the basic procedure here for the latter option above:

-
Create a data directory on a suitable volume on your host system, e.g. /my/own/datadir.

-
Start your mariadb container like this:

$ docker run --name some-mariadb -v /my/own/datadir:/var/lib/mysql:Z -e MARIADB_ROOT_PASSWORD=my-secret-pw -d mariadb:latest

Copy

The -v /my/own/datadir:/var/lib/mysql:Z part of the command mounts the /my/own/datadir directory from the underlying host system as /var/lib/mysql inside the container, where MariaDB by default will write its data files.

##### ⁠No connections until MariaDB init completes

If there is no database initialized when the container starts, then a default database will be created. While this is the expected behavior, this means that it will not accept incoming connections until such initialization completes. This may cause issues when using automation tools, such as docker compose, which start several containers simultaneously.

##### ⁠Health/Liveness/Readiness Checking

See the "Official Images" FAQ⁠ for why there is no default HEALTHCHECK directive. However, you can use the healthcheck.sh script to choose from a (non-exhaustive) list of tests to check for whatever you consider health/liveness/readiness. Refer to the MariaDB Documentation : Using Healthcheck.sh⁠ to learn about how to use it and which exact tests are provided.

##### ⁠Usage against an existing database

If you start your mariadb container instance with a data directory that already contains a database (specifically, a mysql subdirectory), no environment variables that control initialization will be needed or examined, and no pre-existing databases will be changed. The only exception is the non-default MARIADB_AUTO_UPGRADE environment variable, that might cause mysql_upgrade/mariadb-upgrade to run, which might change the system tables.

##### ⁠Backups and Restores

Backing up and restoring databases is important in containers too. The documentation on how to do this can be found on the MariaDB Documentation : Container Backup and Restoration⁠.

##### ⁠Frequently Asked Questions / How to reset root and user passwords

This is documented on MariaDB Documentation : Frequenty Asked Questions of Docker Official Image⁠.

##### ⁠How to install MariaDB plugins

This is documented on MariaDB Documentation : Adding Plugins to the Docker Official Image⁠.

#### ⁠Related Images

- MariaDB MaxScale⁠

#### ⁠Compose File Examples

Example compose files using this mariadb are located in https://github.com/MariaDB/mariadb-docker⁠ in the /examples folder.

#### ⁠License

View license information⁠ for the software contained in this image.

As with all Docker images, these likely also contain other software which may be under other licenses (such as Bash, etc from the base distribution, along with any direct or indirect dependencies of the primary software being contained).

Some additional license information which was able to be auto-detected might be found in the repo-info repository&#x27;s mariadb/ directory⁠.

As for any pre-built image usage, it is the image user&#x27;s responsibility to ensure that any use of this image complies with any relevant licenses for all software contained within.

Tag summary

docker pull mariadb:13.2.1-ubi10-rc

Content typeImage
Digestsha256:6cd837df1…
Size158.4 MB
Last updatedabout 18 hours ago

This week&#x27;s pulls

Pulls:11,017,454
Last week

Learn more

About Official Images

Docker Official Images are a curated set of Docker open source and drop-in solution repositories.

##### Why Official Images?
These images have clear documentation, promote best practices, and are designed for the most common use cases.

Archive

Go back